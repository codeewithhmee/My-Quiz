const Quiz = require("../../model/quiz.model");

const change = async (req, res) => {
    const { quizId } = req.body;
    const userId = req.user._id;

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
                message: "You are not authorized to change this quiz"
            });
        }

        quiz.visibility =
            quiz.visibility === "public" ? "private" : "public";

        await quiz.save();

        return res.status(200).json({
            success: true,
            message: `Quiz is now ${quiz.visibility}`,
            visibility: quiz.visibility
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = change;