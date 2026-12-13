
const QuestionBank = require("../../model/questionBank.modal");

const fetch = async (req, res) => {
  const { topics } = req.body;

  let final_question = [];

  try {
    if (!topics || typeof topics !== "object" || Array.isArray(topics)) {
      return res.status(400).json({
        success: false,
        message: "invalid topics",
      });
    }

    for (const subject of Object.keys(topics)) {
      const subTopics = topics[subject];

      for (const subtopic of subTopics) {
        const subtopic_name = subtopic.name;
        const number_Of_questions = subtopic.numberofqn;
        const difficulty = subtopic.difficulty;

        if (
          !subtopic_name ||
          !Number.isInteger(number_Of_questions) ||
          number_Of_questions < 1 ||
          !["", "easy", "medium", "hard"].includes(difficulty)
        ) {
          return res.status(400).json({
            success: false,
            message: "invalid subtopic configuration",
          });
        }

        const questions = await QuestionBank.aggregate([
          {
            $match: {
              subject,
              subtopic: subtopic_name,
              ...(difficulty && { difficulty }),
            },
          },
          {
            $sample: {
              size: number_Of_questions,
            },
          },
        ]);

        final_question.push(...questions);
      }
    }

    return res.status(200).json({
      success: true,
      question: final_question,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = fetch;
