const router=require('express').Router();
const quizAgent=require('../controllers/agenticAi/quizAgent.controller')

router.post('/quiz-agent',quizAgent);
module.exports=router;