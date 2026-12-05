const router=require('express').Router();
//controllers
const startLobby=require('../controllers/lobby/start.controller').startLobby;
const JoinLobby=require('../controllers/lobby/join.controller').JoinLobby;
const { connectSSE } = require('../controllers/lobby/establish.controller');
const { startQuiz } = require('../controllers/realtimeQuiz/startQuiz.controller');
const submitQuiz=require('../controllers/realtimeQuiz/submit.controller')
const FetchQuiz=require('../controllers/realtimeQuiz/fetchQuestion.controller');
const FetchMyLobbies=require('../controllers/lobby/fetchMyLobb.controller');
//middleware
const authMiddleware=require("../middleware/auth.middleware")

router.post('/start-lobby',authMiddleware,startLobby);
router.post('/start-lobby',authMiddleware,startLobby);
router.post('/join-lobby',authMiddleware,JoinLobby);
router.get("/:lobbyId/events", authMiddleware, connectSSE);
router.post("/:lobbyId/start", authMiddleware, startQuiz);
router.post("/:lobbyId/submit", authMiddleware, submitQuiz);
router.post("/:lobbyId/fetch-question", authMiddleware, FetchQuiz);
router.get('/my-lobbies', authMiddleware, FetchMyLobbies);

module.exports=router