
const router = require("express").Router();

// Controllers
const {
  LocalsignUp,
  GoogleSignUp,
  redirectToUrl
} = require("../controllers/authController/signUp.controller");

const sendOTP = require("../controllers/authController/sendOTP.controller");
const sendOtpForgot = require("../controllers/authController/sendOTP-forgot.controller");
const forgotPassword = require("../controllers/authController/forgot.controller");

const login_controller = require("../controllers/authController/login.controller");
const verifyUser = require("../controllers/authController/verify.controller");
const logout = require("../controllers/authController/logout.controller");

const chnagePass=require("../controllers/authController/chnagepassword.controller");

const UpdateProfile=require("../controllers/authController/update_profile.controller")

// Middleware
const upload = require("../middleware/multer");
const rateLimiter = require("../utils/rateLimiter");

// Signup
router.post("/local-signup", upload.single("image"), LocalsignUp);
router.post("/send-otp", rateLimiter, sendOTP);

// Google OAuth
router.get("/google-signup", GoogleSignUp);
router.post("/OauthRedirect", redirectToUrl);

// Login / Logout
router.post("/login", login_controller);
router.post("/logout", logout);

// User verification
router.post("/verify-user", verifyUser);

// Forgot password
router.post("/send-otp-forgot", rateLimiter, sendOtpForgot);
router.post("/forgot-password", rateLimiter, forgotPassword);

////middleware
const authMiddleware=require("../middleware/auth.middleware")
//update profile
router.post("/update-profile", authMiddleware,upload.single("image"), UpdateProfile);

//chnage password
router.post("/chnage-password",authMiddleware,chnagePass)


module.exports = router;
