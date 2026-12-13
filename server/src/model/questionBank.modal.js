
const mongoose = require("mongoose");

const questionBank = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: true,
      trim: true,
    },

    subtopic: {
      type: String,
      required: true,
      trim: true,
    },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },
    question: {
      type: String,
      required: true,
      trim: true,
    },

    explanation: {
      type: String,
      default: "",
      trim: true,
    },

    options: [
      {
        text: {
          type: String,
          required: true,
          trim: true,
        },

        isCorrect: {
          type: Boolean,
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

questionBank.index({
  subject: 1,
  subtopic: 1,
  difficulty: 1,
});

module.exports = mongoose.model("QuestionBank", questionBank);
