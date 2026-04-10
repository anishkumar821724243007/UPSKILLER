const router = require("express").Router();
const Progress = require("../models/Progress");

// Save progress
router.post("/save", async (req, res) => {
  const { userId, courseId, steps } = req.body;

  const progress = await Progress.findOneAndUpdate(
    { userId, courseId },
    { steps },
    { upsert: true, new: true }
  );

  res.json(progress);
});

// Get progress
router.get("/:userId", async (req, res) => {
  const data = await Progress.find({ userId: req.params.userId });
  res.json(data);
});

module.exports = router;