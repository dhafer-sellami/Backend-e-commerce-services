const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const axios = require("axios");
const db = require("./config/mongodb.json");
const produitRouter = require("./routes/produit");

const app = express();
const serviceName = "Produit-service";
const discoveryUrl = process.env.DISCOVERY_URL || "http://service-discovery:6002/register";
const servicePort = Number(process.env.PORT) || 5001;
const serviceAddress = process.env.SERVICE_ADDRESS || "http://produit-service";

mongoose
  .connect(db.url)
  .then(() => console.log("database connected"))
  .catch((err) => {
    console.log(err);
  });

const registerService = async () => {
  setTimeout(async () => {
    try {
      await axios.post(discoveryUrl, {
        name: "Produit-service",
        address: serviceAddress,
        port: servicePort,
      });
      console.log("Produit-service registered");
    } catch (error) {
      console.log("Error while registering service:", error.message);
    }
  }, 4000);
};
registerService();

app.use(express.json());
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "twig");

app.use("/produits", produitRouter);

app.get("/", (req, res) => {
  res.send("welcome to your service: " + serviceName);
});

app.listen(servicePort, () => {
  console.log(`Produit-service running on port ${servicePort}`);
});
