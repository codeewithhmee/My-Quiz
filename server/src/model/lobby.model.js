
const mongoose = require("mongoose");

const lobbySchema = new mongoose.Schema(
  {
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz",
      required: true
    },
    token: {
      type: String,
      required: true,
      unique: true
    },
    host: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    maxPlayers: {
      type: Number,
      required: true,
      min: 1
    },
    state: {
      type: String,
      enum: ["waiting", "started", "completed", "cancelled"],
      default: "waiting"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Lobby", lobbySchema);
