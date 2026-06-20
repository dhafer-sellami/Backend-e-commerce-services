const express = require("express");
const axios = require("axios");
const app = express();
const port = 7001;
const discoveryUrl = process.env.DISCOVERY_URL || "http://service-discovery:6002/services";

const servicePrefixes = [
  { prefix: "/produits", name: "Produit-service" },
  { prefix: "/produit-service", name: "Produit-service" },
  { prefix: "/commandes", name: "Commandes-service" },
  { prefix: "/commande-service", name: "Commandes-service" },
];

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "API Gateway is running",
    routes: ["/produits", "/commandes"],
  });
});

app.use(async (req, res, next) => {
  try {
    const response = await axios.get(discoveryUrl);
    const services = response.data;
    const matchedPrefix = servicePrefixes.find((item) => req.path.startsWith(item.prefix));

    if (matchedPrefix) {
      req.targetService = services.find((s) => s.name === matchedPrefix.name);
    }

    if (!req.targetService) {
      return res.status(404).send({ message: "Service non trouvable" });
    }

    req.targetServiceUrl = `${req.targetService.address}:${req.targetService.port}`;
    next();
  } catch (err) {
    console.log(err.message);
    res.status(500).send({ message: "Impossible de contacter le service de decouverte" });
  }
});

app.use(async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: `${req.targetServiceUrl}${req.originalUrl}`,
      data: req.body,
      headers: {
        "Content-Type": "application/json",
      },
    });
    res.send(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).send(
      err.response?.data || {
        message: "Erreur lors de la communication avec le microservice",
      }
    );
  }
});

app.listen(port, () => console.log("gateway in run on port 7001"));
