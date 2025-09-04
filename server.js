import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models/User.js";

// Charger les variables d'environnement
dotenv.config({ path: ".env" });

const app = express();
app.use(express.json()); // Pour lire les données JSON envoyées dans req.body

// Connexion à MongoDB
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connecté à MongoDB"))
  .catch((err) => console.error("❌ Erreur MongoDB:", err));

// --- ROUTES CRUD --- //

// GET : récupérer tous les utilisateurs
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Erreur lors de la récupération des utilisateurs" });
  }
});

// POST : ajouter un nouvel utilisateur
app.post("/api/users", async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const newUser = new User({ name, email, age });
    await newUser.save();
    res.status(201).json({ message: "Utilisateur créé avec succès", user: newUser });
  } catch (err) {
    res.status(400).json({ error: "Erreur lors de la création de l'utilisateur" });
  }
});

// PUT : modifier un utilisateur par ID
app.put("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedUser) return res.status(404).json({ error: "Utilisateur non trouvé" });
    res.json({ message: "Utilisateur mis à jour", user: updatedUser });
  } catch (err) {
    res.status(400).json({ error: "Erreur lors de la mise à jour" });
  }
});

// DELETE : supprimer un utilisateur par ID
app.delete("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) return res.status(404).json({ error: "Utilisateur non trouvé" });
    res.json({ message: "Utilisateur supprimé", user: deletedUser });
  } catch (err) {
    res.status(400).json({ error: "Erreur lors de la suppression" });
  }
});

// Démarrer le serveur
const PORT = process.env.PORT || 2000;
app.listen(PORT, () => console.log(`🌍 Serveur lancé sur le port ${PORT}`));
