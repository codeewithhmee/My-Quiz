
const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium"
    },

    visibility: {
      type: String,
      enum: ["public", "private"],
      default: "public"
    },
    embeddingVector:{
      type:[Number],
      default:[]
    },
    questions: [
      {
        topic: {
          type: String,
          required: true,
          trim: true
        },

        explanation: {
          type: String,
          default: "",
          trim: true
        },

        options: [
          {
            text: {
              type: String,
              required: true,
              trim: true
            },

            isCorrect: {
              type: Boolean,
              required: true
            }
          }
        ]
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Quiz", quizSchema);
