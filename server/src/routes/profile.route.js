const router=require('express').Router();
//controllers
const Search=require("../controllers/ProfileSearch/search.controller")
const userInfo=require("../controllers/ProfileSearch/getInfoUser.controller")
////middleware
const authMiddleware=require("../middleware/auth.middleware")

router.post('/search',Search);
router.post('/user-info',authMiddleware,userInfo);
module.exports=router;