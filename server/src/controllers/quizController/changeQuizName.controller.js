
const Quiz = require("../../model/quiz.model");

const changeQuizName = async (req, res) => {
    const userId = req.user._id;
    const { quizId, quizName } = req.body;

    try {
        if (!quizId || !quizName || !quizName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Quiz ID and quiz name are required"
            });
        }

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

        quiz.name = quizName.trim();
        await quiz.save();

        return res.status(200).json({
            success: true,
            message: "Quiz name updated successfully",
            quiz
        });

    } catch (error) {
        console.error("Change quiz name error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports =  changeQuizName ;
