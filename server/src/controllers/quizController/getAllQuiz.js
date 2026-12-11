
const Quiz = require("../../model/quiz.model");
const Save = require("../../model/savequiz.model");
const redisClient = require("../../config/redis");

const getAllQuiz = async (req, res) => {
  try {
    const userId = req.user._id;
    const limit = 5;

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

    const redisKey = `feed:difficulty:${difficulty || "all"}:name:${name?.trim() || "all"}:author:${author || "all"}:page:${pageNumber}`;

    let cachedData = null;

    if (redisClient.isReady) {
      cachedData = await redisClient.get(redisKey);
    }

    let quizzes;
    let totalQuizzes;

    if (cachedData) {
      const data = JSON.parse(cachedData);
      quizzes = data.quizzes;
      totalQuizzes = data.totalQuizzes;
    } else {
      totalQuizzes = await Quiz.countDocuments(filter);

      quizzes = await Quiz.find(filter)
        .select("_id author description difficulty name")
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * limit)
        .limit(limit)
        .populate("author", "name image isVerified")
        .lean();

      if (redisClient.isReady) {
        await redisClient.set(
          redisKey,
          JSON.stringify({ quizzes, totalQuizzes }),
          { EX: 60 }
        );
      }
    }

    const savedQuizes = await Save.findOne({ userId })
      .select("savedQuizzes")
      .lean();

    const savedSet = new Set(
      (savedQuizes?.savedQuizzes || []).map((id) => id.toString()),
    );

    const finalQuizzes = quizzes.map((quiz) => ({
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
