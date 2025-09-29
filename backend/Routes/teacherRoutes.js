
const express = require("express");
const router = express.Router();


router.post("/poll", (req, res) => {
  const { question, options, timeLimit } = req.body;

  if (!question || !options || !timeLimit) {
    return res.status(400).json({ error: "All fields required" });
  }

 
  console.log("✅ New Poll Created:", { question, options, timeLimit });

  res.json({ success: true, message: "Poll created successfully" });
});

module.exports = router;

