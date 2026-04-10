const router = require("express").Router();
const Resume = require("../models/Resume");

// Save resume
router.post("/save", async (req, res) => {
  const resume = new Resume({
    userId: req.body.userId,
    data: req.body.data
  });
  await resume.save();
  res.json(resume);
});

// Get resumes
router.get("/:userId", async (req, res) => {
  const resumes = await Resume.find({ userId: req.params.userId });
  res.json(resumes);
});

module.exports = router;