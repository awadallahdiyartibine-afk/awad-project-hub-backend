const express = require("express");
const Note = require("../models/Note");

const router = express.Router();

// Ajouter une note
router.post("/", async (req, res) => {
  try {
    const note = await Note.create(req.body);
    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Notes d’un projet
router.get("/project/:projectId", async (req, res) => {
  const notes = await Note.find({
    projectId: req.params.projectId,
  }).sort({ createdAt: -1 });

  res.json(notes);
});

module.exports = router;
