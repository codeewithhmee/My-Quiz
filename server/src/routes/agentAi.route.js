const router=require('express').Router();
const quizAgent=require('../controllers/agenticAi/quizAgent.controller')
const authMiddleware=require('../middleware/auth.middleware')
router.post('/quiz-agent', authMiddleware, quizAgent);
module.exports=router;