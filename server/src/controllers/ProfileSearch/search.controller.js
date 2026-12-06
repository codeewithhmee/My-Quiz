
const User = require("../../model/user.model");

const Search = async (req, res) => {
  const { name } = req.body;

  try {
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search name is required",
      });
    }

    const user = await User.find({
      name: { $regex: name.trim(), $options: "i" },
    })
      .select("name email image isVerified")
      .limit(20);

    return res.status(200).json({
      success: true,
      users: user,
    });

  } catch (error) {
    console.error("User search error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = Search;
