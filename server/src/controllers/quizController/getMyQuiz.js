const Quiz = require("../../model/quiz.model");
const fetchingAllQuiz = async (req, res) => {
 const _id=req.user._id;

  try {
    const quizes = await Quiz.find({author:_id}).select("-questions").populate("author", "name email image").sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      quizes: quizes,
      profile:req.user
    });

  } catch (error) {
    console.log("Error in fetching Quiz:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

module.exports = fetchingAllQuiz;
