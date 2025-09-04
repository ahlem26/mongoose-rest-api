import mongoose from "mongoose";

// Définir le schéma utilisateur
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // obligatoire
  },
  email: {
    type: String,
    required: true,
    unique: true, // pas de doublons
  },
  age: {
    type: Number,
    default: 18, // valeur par défaut
  },
});

// Exporter le modèle
export const User = mongoose.model("User", userSchema);
