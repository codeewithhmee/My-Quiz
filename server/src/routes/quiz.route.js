const router = require("express").Router();
//controllers
const generateQuiz = require("../controllers/quizController/generateQuiz");
const myQuizes = require("../controllers/quizController/getMyQuiz");
const allQuizes = require("../controllers/quizController/getAllQuiz"); //this is for public user
const startQuiz = require("../controllers/quizController/startQuiz");
const submitQuiz = require("../controllers/quizController/submitQuiz");
const generateTokenPrivate = require("../controllers/quizController/generateTokenPrivate");
const deleteQuiz = require("../controllers/quizController/delete.controller");
const saveQuiz = require("../controllers/quizController/save.controller");
const getRecomededQuiz=require("../controllers/Recomdation/getQuiz.controller")
const addSpecificQuestion=require("../controllers/quizEngine/add.controller")
const fetchSpecificQuiz=require("../controllers/quizEngine/fetch.controller")
const fetchSave=require("../controllers/quizController/fetch_save.controller")
const chnageQuizName=require("../controllers/quizController/changeQuizName.controller")
const changeVisibility=require("../controllers/Visibility/change.controller")

//middleware
const authMiddleware = require("../middleware/auth.middleware");

router.post("/generate-quiz", authMiddleware, generateQuiz);
router.get("/get-my-quizes", authMiddleware, myQuizes);
router.get("/get-all-quizes", authMiddleware, allQuizes);
router.post("/:quizId/start", startQuiz);
router.post("/:quizId/submit",authMiddleware, submitQuiz);
router.post("/generate-private-token", authMiddleware, generateTokenPrivate);
router.delete("/delete-quiz/:quizId", authMiddleware, deleteQuiz);
router.post("/save", authMiddleware, saveQuiz);
router.get("/get-recom",authMiddleware,getRecomededQuiz)
router.post("/add-specific",authMiddleware,addSpecificQuestion)//make admin later or remove this oruter later
router.post("/get-specific",fetchSpecificQuiz);
router.get("/get-myquiz",authMiddleware,fetchSave)
router.patch("/change-quiz-name",authMiddleware,chnageQuizName)
router.post("/change-visibility",authMiddleware,changeVisibility)

module.exports = router;
