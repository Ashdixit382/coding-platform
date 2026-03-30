const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema({

  title: String,

  description: String,

  exampleInput: String,

  exampleOutput: String,

  testCases: [
    {
      input: String,
      expected: String
    }
  ]

});

module.exports = mongoose.model("Problem", problemSchema);