const mongoose = require("mongoose");

const TestResultSchema = new mongoose.Schema({

  studentId: String,
  testId: String,

  codingResults: [
    {
      problemId: String,
      passedTestCases: Number,
      totalTestCases: Number
    }
  ],

  mcqAnswers: [
    {
      questionId: String,
      selected: Number
    }
  ],

  mcqScore: Number,

  submittedAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("TestResult", TestResultSchema);