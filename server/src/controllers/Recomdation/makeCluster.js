
const Quiz = require("../../model/quiz.model");
const cosine = require("./findCosine");
const Cluster = require("../../model/cluster.model");

const makeCluster = async () => {
  const threshold = 0.75;

  try {
    const quizzes = await Quiz.find()
      .select("embeddingVector name")
      .lean();

    const finalCluster = [];

    for (let i = 0; i < quizzes.length; i++) {
      if (quizzes[i].isSet) continue;

      if (
        !Array.isArray(quizzes[i].embeddingVector) ||
        quizzes[i].embeddingVector.length === 0
      ) {
        continue;
      }

      const cluster = [];

      quizzes[i].isSet = true;
      cluster.push(quizzes[i]._id);

      for (let j = i + 1; j < quizzes.length; j++) {
        if (quizzes[j].isSet) continue;

        const vector = quizzes[j].embeddingVector;

        if (
          !Array.isArray(vector) ||
          vector.length !== quizzes[i].embeddingVector.length
        ) {
          continue;
        }

        const similarity = cosine(
          quizzes[i].embeddingVector,
          vector
        );

        if (similarity >= threshold) {
          cluster.push(quizzes[j]._id);
          quizzes[j].isSet = true;
        }
      }

      finalCluster.push(cluster);
    }

    await Cluster.deleteMany({});

    if (finalCluster.length > 0) {
      await Cluster.insertMany(
        finalCluster.map((quizIds) => ({
          quizzes: quizIds
        }))
      );
    }
    

    return finalCluster;

  } catch (error) {
    console.error("Clustering error:", error);
    throw error;
  }
};

module.exports = makeCluster;
