
const mongoose = require("mongoose");

const lobbySchema = new mongoose.Schema(
  {
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz",
      required: true
    },
    name: {
      type: String,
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

    // Total quiz duration in seconds
    duration: {
      type: Number,
      required: true,
      min: 1
    },

    // Quiz start timestamp
    startedAt: {
      type: Date,
      default: null
    },

    // Quiz expiration timestamp
    endsAt: {
      type: Date,
      default: null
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
