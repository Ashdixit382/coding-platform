const mongoose = require("mongoose");

const TestAttemptSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true
  },
  testId: {
    type: String,
    required: true
  },
  startedAt: {
    type: Date,
    default: Date.now
  },
  submitted: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("TestAttempt", TestAttemptSchema);