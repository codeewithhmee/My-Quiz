const mongoose = require("mongoose");

const clusterSchema = new mongoose.Schema({
    name: {
        type: String,
        default: "Untitled Cluster"
    },
    quizzes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Quiz"
    }]
}, { timestamps: true });

module.exports = mongoose.model("Cluster", clusterSchema);