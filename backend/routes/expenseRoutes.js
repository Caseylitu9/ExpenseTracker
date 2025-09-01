import express from "express";
import Expense from "../models/Expense.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Get expenses for user
router.get("/", auth, async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Add expense
router.post("/", auth, async (req, res) => {
  try {
    const { title, amount } = req.body;
    const exp = new Expense({ title, amount, user: req.user.id });
    const saved = await exp.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Delete expense
router.delete("/:id", auth, async (req, res) => {
  try {
    const exp = await Expense.findById(req.params.id);
    if (!exp) return res.status(404).json({ msg: "Not found" });
    if (exp.user.toString() !== req.user.id) return res.status(403).json({ msg: "Forbidden" });
    await exp.deleteOne();
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;
