const router=require('express').Router();

const authMiddleware=require("../middleware/auth.middleware")

const Post=require("../controllers/Status/Post.controller")
const Get=require("../controllers/Status/Get.controller")

router.post('/post',authMiddleware,Post);
router.get('/get',Get)
module.exports=router;