
const QuestionBank = require("../../model/questionBank.modal");

const Addquestion = async (req, res) => {
  const {
    subject,
    subtopic,
    difficulty,
    question,
    explanation,
    options,
  } = req.body;

  try {
    // Basic validation
    if (!subject || !subtopic || !question || !options) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    if (!Array.isArray(options) || options.length < 4) {
      return res.status(400).json({
        success: false,
        message: "At least 4 options are required",
      });
    }

    const correctAnswers = options.filter(
      (option) => option.isCorrect === true
    );

    if (correctAnswers.length !== 1) {
      return res.status(400).json({
        success: false,
        message: "Exactly one option must be correct",
      });
    }



    // Save question
    const newQuestion = await QuestionBank.create({
      subject,
      subtopic,
      difficulty,
      question,
      explanation,
      options,

    });

    return res.status(201).json({
      success: true,
      message: "Question added successfully",
      question: newQuestion,
    });

  } catch (error) {
    console.error("Add question error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = Addquestion;
