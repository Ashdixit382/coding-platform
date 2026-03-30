const mongoose = require("mongoose");

const TestSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  duration: {
    type: Number,
    required: true
  },

  active: {
    type: Boolean,
    default: false
  },

  codingQuestions: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem"
    }
  ],

  mcqQuestions: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MCQ"
    }
  ]

});

module.exports = mongoose.model("Test", TestSchema);