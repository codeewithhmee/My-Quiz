const router=require('express').Router();
const makeVerified=require("../controllers/AccountVerification/makeverified.controller")
//middleware
const authMiddleware=require("../middleware/auth.middleware")

router.get('/makeVerified', authMiddleware, makeVerified);
module.exports=router;