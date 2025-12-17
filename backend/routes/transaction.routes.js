const express = require("express");
const Transaction = require("../models/Transaction");

const router = express.Router();

// CREATE transaction
router.post("/", async (req, res) => {
  try {
    const transaction = await Transaction.create(req.body);
    res.status(201).json(transaction);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET transactions by project
router.get("/project/:projectId", async (req, res) => {
  try {
    const transactions = await Transaction.find({
      projectId: req.params.projectId,
    });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
