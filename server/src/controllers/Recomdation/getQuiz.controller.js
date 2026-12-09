const LocalAttempts = require("../../model/localAttempt.modal");
const Clusters = require("../../model/cluster.model");

const MAX_QUIZZES = 100;

const getQuizes = async (req, res) => {
  try {
    const userId = req.user._id;

    // 1. Quiz IDs attempted by the user
    const attemptedQuizzes = await LocalAttempts.distinct("quizId", { userId });
    const attemptedSet = new Set(attemptedQuizzes.map((id) => id.toString()));

    // 2. Clusters with public quizzes
    const clusters = await Clusters.find()
      .select("quizzes")
      .populate({
        path: "quizzes",
        match: { visibility: "public" },
        select: "name description difficulty author",
        populate: {
          path: "author",
          select: "name image isVerified",
        },
      })
      .lean();

    // 3. Build groups with attempted count per cluster
    const groups = clusters.map((cluster) => {
      const quizzes = cluster.quizzes.filter(Boolean);
      const count = quizzes.reduce(
        (acc, q) => acc + (attemptedSet.has(q._id.toString()) ? 1 : 0),
        0
      );
      return { count, clusterId: cluster._id, quizzes };
    });

    // 4. Highest attempted count first
    groups.sort((a, b) => b.count - a.count);

    // 5. Flatten in that order and keep only the first 100
    const quizzes = [];
    for (const group of groups) {
      for (const quiz of group.quizzes) {
        if (quizzes.length >= MAX_QUIZZES) break;
        quizzes.push({
          ...quiz,
          clusterId: group.clusterId,
          clusterCount: group.count,
          attempted: attemptedSet.has(quiz._id.toString()),
        });
      }
      if (quizzes.length >= MAX_QUIZZES) break;
    }

    return res.status(200).json({ quizzes });
  } catch (error) {
    console.error("Recommendation error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = getQuizes;