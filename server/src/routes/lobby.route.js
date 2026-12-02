const router=require('express').Router();
//controllers
const startLobby=require('../controllers/lobby/start.controller').startLobby;
const JoinLobby=require('../controllers/lobby/join.controller').JoinLobby;
const { connectSSE } = require('../controllers/lobby/establish.controller');
//middleware
const authMiddleware=require("../middleware/auth.middleware")

router.post('/start-lobby',authMiddleware,startLobby);
router.post('/start-lobby',authMiddleware,startLobby);
router.post('/join-lobby',authMiddleware,JoinLobby);
router.get("/:lobbyId/events", authMiddleware, connectSSE);

module.exports=router