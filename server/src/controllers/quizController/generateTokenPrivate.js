
const Quiz = require("../../model/quiz.model");
const PrivateQuizToken = require("../../model/privateQuizToken.model");
const crypto = require("crypto");

const generateTokenPrivate = async (req, res) => {
    const userId = req.user._id;
    const { quizId } = req.body;

    try {
        const quiz = await Quiz.findById(quizId);

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: "Quiz not found"
            });
        }

        if (quiz.author.toString() !== userId.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized"
            });
        }

        if (quiz.visibility !== "private") {
            return res.status(400).json({
                success: false,
                message: "Quiz is not private"
            });
        }

        const token = crypto.randomBytes(32).toString("hex");

        const privateToken = await PrivateQuizToken.findOneAndUpdate(
            { quizId },
            { $set: { token } },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        return res.status(200).json({
            success: true,
            token: privateToken.token,
            message: "New private token generated successfully"
        });

    } catch (error) {
        console.log("Error generating private token:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = generateTokenPrivate;
