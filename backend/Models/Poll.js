const mongoose = require("mongoose");

const pollSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [String],
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
  isActive: { type: Boolean, default: true },
  answers: [
    {
      studentId: String,
      optionChosen: String,
      submittedAt: { type: Date, default: Date.now }
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Poll", pollSchema);

