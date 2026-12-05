
const mongoose = require("mongoose");

const verifiedTokenSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    booked: {
      type: Boolean,
      default: false
    },

    bookedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    }
  },
  { timestamps: true }
);
const token = mongoose.model("Token", verifiedTokenSchema);

module.exports = token;
