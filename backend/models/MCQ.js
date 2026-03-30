const mongoose = require("mongoose");

const MCQSchema = new mongoose.Schema({
  question: String,
  options: [String],
  correctAnswer: Number
});

module.exports = mongoose.model("MCQ", MCQSchema);