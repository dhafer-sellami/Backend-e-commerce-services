const mongoose = require("mongoose");

const commandeSchema = new mongoose.Schema(
  {
    clientNom: {
      type: String,
      required: true,
      trim: true,
    },
    clientEmail: {
      type: String,
      required: true,
      trim: true,
    },
    quantite: {
      type: Number,
      required: true,
      min: 1,
    },
    prixTotal: {
      type: Number,
      required: true,
      min: 0,
    },
    dateCommande: {
      type: Date,
      default: Date.now,
    },
    adresseLivraison: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("commande", commandeSchema);
