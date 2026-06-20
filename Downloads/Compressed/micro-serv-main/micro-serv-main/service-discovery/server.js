const express = require("express");

const app = express();
const port = 6002;
let services = [];

app.use(express.json());

app.post("/register", (req, res) => {
  const { name, address, port } = req.body;
  services = services.filter((service) => service.name !== name);
  services.push({ name, address, port });
  console.log("Service registered: " + name);
  res.status(201).json({ message: "Service registered", name, address, port });
});

app.get("/services", (req, res) => {
  res.json(services);
});

app.listen(port, () => console.log("service decouverte is running on port 6002"));
