const mongoose = require("mongoose");

const ProgressSchema = new mongoose.Schema({
  userId: String,
  courseId: String,
  steps: Object
});

module.exports = mongoose.model("Progress", ProgressSchema);