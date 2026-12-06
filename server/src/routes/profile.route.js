const router=require('express').Router();
//controllers
const Search=require("../controllers/ProfileSearch/search.controller")
const userInfo=require("../controllers/ProfileSearch/getInfoUser.controller")
//
router.post('/search',Search);
router.post('/user-info',userInfo);
module.exports=router;