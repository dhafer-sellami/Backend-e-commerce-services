const Commande = require("../model/commande");

async function ajouterCommande(req, res) {
  try {
    const commande = await Commande.create({
      ...req.body,
      quantite: Number(req.body.quantite),
      prixTotal: Number(req.body.prixTotal),
    });
    return res.status(201).json(commande);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function listerCommandes(req, res) {
  try {
    const commandes = await Commande.find().sort({ createdAt: -1 });
    return res.status(200).json(commandes);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function getCommandeParId(req, res) {
  try {
    const commande = await Commande.findById(req.params.id);
    if (!commande) {
      return res.status(404).json({ message: "Commande introuvable" });
    }
    return res.status(200).json(commande);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function rechercherCommandeParClient(req, res) {
  try {
    const commandes = await Commande.find({
      clientNom: { $regex: req.params.clientNom, $options: "i" },
    });
    return res.status(200).json(commandes);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function rechercherCommandeParEmail(req, res) {
  try {
    const commandes = await Commande.find({
      clientEmail: { $regex: req.params.clientEmail, $options: "i" },
    });
    return res.status(200).json(commandes);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function supprimerCommande(req, res) {
  try {
    const deleted = await Commande.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Commande introuvable" });
    }
    return res.status(200).json({ message: "Commande supprimée avec succès" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function modifierCommande(req, res) {
  try {
    const commande = await Commande.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!commande) {
      return res.status(404).json({ message: "Commande introuvable" });
    }
    return res.status(200).json(commande);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = {
  ajouterCommande,
  listerCommandes,
  getCommandeParId,
  rechercherCommandeParClient,
  rechercherCommandeParEmail,
  supprimerCommande,
  modifierCommande,
};
