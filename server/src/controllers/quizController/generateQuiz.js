
const Quiz = require("../../model/quiz.model");

const generateQuiz = async (req, res) => {
  const {
    name,
    description,
    difficulty,
    visibility,
    questions
  } = req.body;

  if (
    !name.trim() ||
    !difficulty ||
    !Array.isArray(questions) ||
    questions.length === 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Must provide required fields"
    });
  }

  try {
    const quiz = await Quiz.create({
      author: req.user._id,
      name,
      description,
      difficulty,
      visibility,
      questions
    });

    return res.status(201).json({
      success: true,
      message: "Quiz successfully created",
      quizId: quiz._id
    });

  } catch (error) {
    console.log("Error in Creating Quiz:", error);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz data"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = generateQuiz;
