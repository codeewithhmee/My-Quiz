const Quiz = require("../../model/quiz.model");

const getAllQuiz = async ({ name, difficulty, page = 1 } = {}) => {
  const limit = 5;

  const filter = {
    visibility: "public",
  };

  if (name?.trim()) {
    filter.name = {
      $regex: name.trim(),
      $options: "i",
    };
  }

  if (difficulty) {
    filter.difficulty = difficulty;
  }

  const pageNumber = Math.max(1, Number(page) || 1);

  const quizzes = await Quiz.find(filter)
    .select("_id name")
    .sort({ createdAt: -1 })
    .skip((pageNumber - 1) * limit)
    .limit(limit)
    .lean();

  return {
    quizes: quizzes.map((quiz) => ({
      id: quiz._id.toString(),
      name: quiz.name,
    })),
  };
};

module.exports = getAllQuiz;