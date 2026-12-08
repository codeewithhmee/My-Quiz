const mongoose = require("mongoose");

const attemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz",
      required: true,
    },
    quizName:{
        type:String,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    totalQuestions:{
        type:Number,
        required:true
    }
  },
  { timestamps: true },
);

module.exports = mongoose.model("LocalAttempt", attemptSchema);
