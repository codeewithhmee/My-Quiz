
const Status = require("../../model/status.model");

const deleteStatus = async (req, res) => {
    try {
        const { statusId } = req.body;

        if (!statusId) {
            return res.status(400).json({
                success: false,
                message: "Status ID is required"
            });
        }

        const status = await Status.findById(statusId);

        if (!status) {
            return res.status(404).json({
                success: false,
                message: "Status not found"
            });
        }

        if (status.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized to delete this status"
            });
        }

        await Status.findByIdAndDelete(statusId);

        return res.status(200).json({
            success: true,
            message: "Status deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = deleteStatus;
