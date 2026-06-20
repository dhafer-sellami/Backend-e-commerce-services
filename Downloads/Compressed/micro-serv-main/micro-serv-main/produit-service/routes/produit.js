const express = require("express");
const router = express.Router();
const produitController = require("../controller/produitController");
const validate = require("../middl/validate");

router.get("/test", (req, res) => {
  res.json({ message: "Service Produit en cours d'execution" });
});

router.post("/ajouter", validate, produitController.ajouterProduit);
router.get("/liste", produitController.listerProduits);
router.get("/id/:id", produitController.getProduitParId);
router.get("/recherche/nom/:nom", produitController.rechercherProduitParNom);
router.get("/recherche/categorie/:categorie", produitController.rechercherProduitParCategorie);
router.get("/stock/:id", produitController.verifierStock);
router.delete("/supprimer/:id", produitController.supprimerProduit);
router.put("/modifier/:id", validate, produitController.modifierProduit);

module.exports = router;
