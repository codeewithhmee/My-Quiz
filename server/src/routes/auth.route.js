const router=require('express').Router();
//controllers
const {LocalsignUp,GoogleSignUp,redirectToUrl}=require('../controllers/authController/signUp.controller')
const sendOTP=require("../controllers/authController/sendOTP.controller")
const rateLimiter=require("../utils/rateLimiter")
const login_controller=require("../controllers/authController/login.controller")
const verifyUser=require("../controllers/authController/verify.controller");
//middleware
const upload=require('../middleware/multer')

router.post('/local-signup',upload.single('image'),LocalsignUp);
router.post('/send-otp',rateLimiter,sendOTP);
router.post('/OauthRedirect',redirectToUrl);
router.get('/google-signup',GoogleSignUp);
router.post('/login',login_controller);
router.post('/verify-user',verifyUser);

module.exports=router