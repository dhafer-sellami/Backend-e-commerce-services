const express = require("express");
const router = express.Router();
const commandeController = require("../controller/commandeController");
const validate = require("../middl/validate");

router.get("/test", (req, res) => {
  res.json({ message: "Service Commandes en cours d'execution" });
});

router.post("/ajouter", validate, commandeController.ajouterCommande);
router.get("/liste", commandeController.listerCommandes);
router.get("/id/:id", commandeController.getCommandeParId);
router.get("/recherche/client/:clientNom", commandeController.rechercherCommandeParClient);
router.get("/recherche/email/:clientEmail", commandeController.rechercherCommandeParEmail);
router.delete("/supprimer/:id", commandeController.supprimerCommande);
router.put("/modifier/:id", validate, commandeController.modifierCommande);

module.exports = router;
