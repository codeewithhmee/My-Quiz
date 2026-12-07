const mongoose = require("mongoose");

const savedQuizSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
  },

  savedQuizzes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Quiz"
  }]

}, { timestamps: true });

module.exports = mongoose.model("SavedQuiz", savedQuizSchema);