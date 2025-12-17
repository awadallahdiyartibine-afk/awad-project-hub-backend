const express = require("express");
const Image = require("../models/Image");
const upload = require("../middleware/upload");

const router = express.Router();

// Upload image
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const image = await Image.create({
      projectId: req.body.projectId,
      filename: req.file.filename,
      url: `/uploads/${req.file.filename}`,
    });

    res.status(201).json(image);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Images d’un projet
router.get("/project/:projectId", async (req, res) => {
  const images = await Image.find({
    projectId: req.params.projectId,
  });

  res.json(images);
});

module.exports = router;
