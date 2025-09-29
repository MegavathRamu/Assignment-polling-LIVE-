
exports.createStudent = async (req, res) => {
    try {
      const { name } = req.body;
  
      // --- Database Simulation ---
      // In a real app, you would save the student's name to your database.
      console.log("--- REGISTERING STUDENT IN DATABASE (SIMULATED) ---");
      console.log("Student Name:", name);
      console.log("-----------------------------------------------");
  
      if (!name) {
        return res.status(400).json({ error: "Name is required." });
      }
  
      res.status(201).json({ message: "Student registered successfully!", student: { name } });
    } catch (error) {
      res.status(500).json({ error: "Server error while creating student." });
    }
  };
