const express = require("express");
const router = express.Router();
const Problem = require("../models/Problem");


// GET all problems
router.get("/", async (req, res) => {

  try {

    const problems = await Problem.find();

    res.json(problems);

  } catch (error) {

    res.status(500).json({
      message: "Error fetching problems"
    });

  }

});



// GET single problem
router.get("/:id", async (req, res) => {

  try {

    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        message: "Problem not found"
      });
    }

    res.json(problem);

  } catch (error) {

    res.status(500).json({
      message: "Error fetching problem"
    });

  }

});



// CREATE new problem (admin use)
router.post("/", async (req, res) => {

  try {

    const problem = new Problem(req.body);

    await problem.save();

    res.json({
      message: "Problem created successfully",
      problem
    });

  } catch (error) {

    res.status(500).json({
      message: "Error creating problem"
    });

  }

});



module.exports = router;