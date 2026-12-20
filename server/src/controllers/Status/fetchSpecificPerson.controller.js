
const Status = require("../../model/status.model");

const fetch = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        const statuses = await Status.find({ author: userId })
            .populate("author", "name image isVerified")
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            count: statuses.length,
            statuses
        });

    } catch (error) {
        console.error("Fetch statuses error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = fetch;
