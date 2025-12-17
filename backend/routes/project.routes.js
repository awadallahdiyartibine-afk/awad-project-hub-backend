const express = require("express");
const Project = require("../models/Projects");
const Transaction = require("../models/Transaction");

const router = express.Router();

// CREATE project
router.post("/", async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET project summary (expenses, income, profit)
router.get("/:id/summary", async (req, res) => {
  try {
    const transactions = await Transaction.find({ projectId: req.params.id });

    const totalExpenses = transactions
      .filter(t => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalIncome = transactions
      .filter(t => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    res.json({
      totalExpenses,
      totalIncome,
      profit: totalIncome - totalExpenses,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
