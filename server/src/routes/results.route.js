const router=require('express').Router();
const fetchMyTests=require('../controllers/ResultOfLobbyExam/fetchmytests.controller')
const LeaderBoard=require('../controllers/ResultOfLobbyExam/LeaderBoard.controller');
//middleware
const authMiddleware=require("../middleware/auth.middleware")

router.get('/my-tests', authMiddleware, fetchMyTests);
router.post('/leaderboard',authMiddleware,LeaderBoard)
module.exports=router;