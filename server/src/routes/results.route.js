const router=require('express').Router();
const fetchMyTests=require('../controllers/ResultOfLobbyExam/fetchmytests.controller')
//middleware
const authMiddleware=require("../middleware/auth.middleware")

router.get('/my-tests', authMiddleware, fetchMyTests);
module.exports=router;