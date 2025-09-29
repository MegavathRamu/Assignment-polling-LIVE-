
exports.createPoll = async (req, res) => {
    try {
      const { question, options, correctAnswerIndex } = req.body;
  
      
      console.log("--- SAVING POLL TO DATABASE (SIMULATED) ---");
      console.log("Question:", question);
      console.log("Options:", options);
      console.log("Correct Answer Index:", correctAnswerIndex);
      console.log("-----------------------------------------");
  
      if (!question) {
        return res.status(400).json({ error: "Question field is required." });
      }
  
      res.status(201).json({ message: "Poll saved successfully!", poll: req.body });
  
    } catch (error) {
      res.status(500).json({ error: "Server error while creating poll." });
    }
  };
