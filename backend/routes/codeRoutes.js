const express = require("express");
const router = express.Router();
const axios = require("axios");
const Problem = require("../models/Problem");

const languageMap = {
  cpp: 54,
  python: 71,
  java: 62,
  javascript: 63
};

router.post("/run", async (req, res) => {

  try {

    const { code, input, language } = req.body;

    const language_id = languageMap[language];

    const response = await axios.post(
      "https://ce.judge0.com/submissions?wait=true",
      {
        source_code: code,
        language_id,
        stdin: input
      }
    );

    const output = response.data.stdout
      ? response.data.stdout.trim()
      : "No Output";

    res.json({ output });

  } catch (error) {

    console.log(error);

    res.json({ output: "Execution Error" });

  }

});


router.post("/submit/:id", async (req, res) => {

  const { code, language } = req.body;

  const problem = await Problem.findById(req.params.id);

  const language_id = languageMap[language];

  const results = await Promise.all(

    problem.testCases.map(async (test) => {

      const response = await axios.post(
        "https://ce.judge0.com/submissions?wait=true",
        {
          source_code: code,
          language_id,
          stdin: test.input
        }
      );

      const output = response.data.stdout
        ? response.data.stdout.trim()
        : "";

      return {
        input: test.input,
        expected: test.expected,
        output,
        passed: output === test.expected
      };

    })
  );

  res.json(results);

});

module.exports = router;