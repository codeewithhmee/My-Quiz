
const Quiz = require("../../model/quiz.model");
const Save = require("../../model/savequiz.model");
//remove thus
const makeCluster=require("../Recomdation/makeCluster");

const getAllQuiz = async (req, res) => {
  const userId = req.user._id;
  const limit = 5;
  const resultd=await makeCluster()

  try {
    const { difficulty, name, page, author } = req.query;
    const pageNumber = Math.max(1, Number(page) || 1);

    const filter = {
      visibility: "public",
    };

    if (difficulty) filter.difficulty = difficulty;
    if (author) filter.author = author;

    if (name?.trim()) {
      filter.name = {
        $regex: name.trim(),
        $options: "i",
      };
    }

    const totalQuizzes = await Quiz.countDocuments(filter);

    const quizzes = await Quiz.find(filter)
      .select("_id author description difficulty name")
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * limit)
      .limit(limit)
      .populate("author", "name image isVerified")
      .lean();

    const savedQuizes = await Save.findOne({ userId })
      .select("savedQuizzes")
      .lean();

    const savedSet = new Set(
      (savedQuizes?.savedQuizzes || []).map(id => id.toString())
    );

    const finalQuizzes = quizzes.map(quiz => ({
      ...quiz,
      isSaved: savedSet.has(quiz._id.toString()),
    }));

    return res.status(200).json({
      success: true,
      quizzes: finalQuizzes,
      pagination: {
        currentPage: pageNumber,
        totalPages: Math.ceil(totalQuizzes / limit),
        totalQuizzes,
        hasNextPage: pageNumber * limit < totalQuizzes,
      },
    });

  } catch (error) {
    console.error("Error fetching quizzes:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = getAllQuiz;
