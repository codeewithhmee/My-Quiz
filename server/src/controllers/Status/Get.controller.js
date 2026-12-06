const Status = require("../../model/status.model");

const GetStatus = async (req, res) => {
  try {
    const statuses = await Status.find()
      .populate("author", "name image isVerified")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Statuses fetched successfully",
      count: statuses.length,
      statuses,
    });

  } catch (error) {
    console.error("Get status error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = GetStatus;