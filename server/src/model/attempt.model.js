const mongoose = require("mongoose");

const attemptSchema = new mongoose.Schema(
  {
    lobbyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lobby",
      required: true
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    answers: {
      type: [Number],
      required: true
    },

    score: {
      type: Number,
      required: true,
      min: 0
    },

    submittedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

attemptSchema.index(
  { lobbyId: 1, userId: 1 },
  { unique: true }
);
// this index makes that a user can only have one attempt per lobby

module.exports = mongoose.model("Attempt", attemptSchema);