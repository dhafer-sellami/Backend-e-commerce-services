const Produit = require("../model/produit");

const normalizeProduct = (payload = {}) => {
  const stock = Number(payload.stock);
  return {
    ...payload,
    prix: Number(payload.prix),
    stock,
    disponible:
      typeof payload.disponible === "boolean" ? payload.disponible : stock > 0,
  };
};

async function ajouterProduit(req, res) {
  try {
    const produit = await Produit.create(normalizeProduct(req.body));
    return res.status(201).json(produit);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function listerProduits(req, res) {
  try {
    const produits = await Produit.find().sort({ createdAt: -1 });
    return res.status(200).json(produits);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function getProduitParId(req, res) {
  try {
    const produit = await Produit.findById(req.params.id);
    if (!produit) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    return res.status(200).json(produit);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function rechercherProduitParNom(req, res) {
  try {
    const produits = await Produit.find({
      nom: { $regex: req.params.nom, $options: "i" },
    });
    return res.status(200).json(produits);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function rechercherProduitParCategorie(req, res) {
  try {
    const produits = await Produit.find({
      categorie: { $regex: req.params.categorie, $options: "i" },
    });
    return res.status(200).json(produits);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function verifierStock(req, res) {
  try {
    const produit = await Produit.findById(req.params.id);
    if (!produit) {
      return res.status(404).json({ message: "Produit introuvable" });
    }

    return res.status(200).json({
      id: produit._id,
      nom: produit.nom,
      stock: produit.stock,
      disponible: produit.stock > 0,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function supprimerProduit(req, res) {
  try {
    const deleted = await Produit.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    return res.status(200).json({ message: "Produit supprimé avec succès" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function modifierProduit(req, res) {
  try {
    const existing = await Produit.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Produit introuvable" });
    }

    const mergedPayload = {
      nom: req.body.nom ?? existing.nom,
      categorie: req.body.categorie ?? existing.categorie,
      marque: req.body.marque ?? existing.marque,
      prix: req.body.prix ?? existing.prix,
      stock: req.body.stock ?? existing.stock,
      disponible:
        typeof req.body.disponible === "boolean"
          ? req.body.disponible
          : existing.disponible,
    };

    const produit = await Produit.findByIdAndUpdate(
      req.params.id,
      normalizeProduct(mergedPayload),
      {
        new: true,
        runValidators: true,
      }
    );
    if (!produit) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    return res.status(200).json(produit);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = {
  ajouterProduit,
  listerProduits,
  getProduitParId,
  rechercherProduitParNom,
  rechercherProduitParCategorie,
  verifierStock,
  supprimerProduit,
  modifierProduit,
};
