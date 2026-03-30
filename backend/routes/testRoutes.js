const express = require("express");
const router = express.Router();

const Test = require("../models/Test");
const TestAttempt = require("../models/TestAttempt");
const MCQ = require("../models/MCQ");
const TestResult = require("../models/TestResult");

// START TEST (one attempt only)

router.put("/checking/:testId", async (req, res) => {
  console.log("yes i am activated")
  try {
    // sab tests inactive kar do
    await Test.updateMany({}, { active: false });

    // jo test start karna hai usko active karo
    const test = await Test.findByIdAndUpdate(
      req.params.testId,
      { active: true },
      { new: true },
    );

    res.json(test);
  } catch (err) {
    res.status(500).json({ message: "Error activating test" });
  }
});

router.get("/active", async (req, res) => {
  console.log("hello from active api testroutes");
  try {
    const test = await Test.findOne({ active: true });
    res.json(test);
  } catch (err) {
    res.status(500).json({ message: "Error" });
  }
});


router.post("/start-test", async (req, res) => {
  cout<<"hello from start-test api from testRoutes.js";
  try {
    const { studentId, testId } = req.body;

    const existing = await TestAttempt.findOne({
      studentId,
      testId,
    });

    if (existing) {
      return res.status(400).json({
        message: "You have already attempted this test",
      });
    }

    const attempt = new TestAttempt({
      studentId,
      testId,
    });

    await attempt.save();

    res.json({
      message: "Test started",
      attempt,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error starting test",
    });
  }
});

// GET FULL TEST (coding + mcq)
router.get("/:testId", async (req, res) => {
  console.log("hello from testId testRoutes.")
  try {
    const test = await Test.findById(req.params.testId)
      .populate("codingQuestions")
      .populate("mcqQuestions");

    if (!test) {
      return res.status(404).json({
        message: "Test not found",
      });
    }

    res.json(test);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching test",
    });
  }
});



// GET MCQ QUESTIONS
router.get("/mcqs/all", async (req, res) => {
  try {
    const questions = await MCQ.find().limit(20);

    res.json(questions);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching MCQs",
    });
  }
});

router.post("/submit", async (req, res) => {
  try {
    const { studentId, testId, codingResults, mcqAnswers } = req.body;

    const existing = await TestResult.findOne({
      studentId,
      testId,
    });

    if (existing) {
      return res.status(400).json({
        message: "Test already submitted",
      });
    }

    let score = 0;

    for (let ans of mcqAnswers) {
      const question = await MCQ.findById(ans.questionId);

      if (question.correctAnswer === ans.selected) {
        score++;
      }
    }

    const result = new TestResult({
      studentId,
      testId,
      codingResults,
      mcqAnswers,
      mcqScore: score,
    });

    await result.save();

    res.json({
      message: "Test submitted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error submitting test",
    });
  }
});

router.get("/check-attempt/:testId/:studentId", async (req, res) => {
  console.log("check-attempt/:testId/:studentId from testRoutes.js")
  try {
    const { testId, studentId } = req.params;

    const existing = await TestResult.findOne({
      testId,
      studentId,
    });

    if (existing) {
      return res.json({
        attempted: true,
      });
    }

    res.json({
      attempted: false,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error checking attempt",
    });
  }
});




module.exports = router;
