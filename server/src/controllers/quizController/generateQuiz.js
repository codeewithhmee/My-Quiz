
const Quiz = require("../../model/quiz.model");
const generateEmbedding = require("../Recomdation/makeEmbeddingVecotr");
//delete this
const makecluster=require("../Recomdation/makeCluster")

const generateQuiz = async (req, res) => {
  const {
    name,
    description,
    difficulty,
    visibility,
    questions
  } = req.body;

  // Validate required fields
  if (
    typeof name !== "string" ||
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

  // generate embedding
  let vector = null;

  try {
    vector = await generateEmbedding({
      name: name.trim(),
      description: description || ""
    });
  } catch (error) {
    console.error("Embedding generation failed:", error.message);
  }
  console.log(vector)
  //delete this
  await makecluster()

  // create quiz
  try {
    const quiz = await Quiz.create({
      author: req.user._id,
      name: name.trim(),
      description,
      difficulty,
      visibility,
      questions,
      embeddingVector: vector
    });

    return res.status(201).json({
      success: true,
      message: "Quiz successfully created",
      quizId: quiz._id
    });

  } catch (error) {
    console.error("Error in Creating Quiz:", error);

    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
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
