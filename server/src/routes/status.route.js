
const router = require("express").Router();

const authMiddleware = require("../middleware/auth.middleware");

const Post = require("../controllers/Status/Post.controller");
const Get = require("../controllers/Status/Get.controller");
const fetchSpecificUserStatus = require("../controllers/Status/fetchSpecificPerson.controller");
const deleteStatus=require("../controllers/Status/delete.controller")

router.post("/post", authMiddleware, Post);
router.get("/get", Get);
router.post("/get-specific-user-status", authMiddleware,fetchSpecificUserStatus);
router.delete('/delete',authMiddleware,deleteStatus)


module.exports = router;
