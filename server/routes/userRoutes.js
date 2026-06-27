const express = require('express');
const router = express.Router();

const { registerUser, loginUser,refreshUserToken } = require('../controllers/userController');
const verifyEmail=require("../services/verify");
const { verify } = require('jsonwebtoken');
router.post('/register', registerUser);
router.get("/verify-email/:token",verifyEmail);
router.post('/login', loginUser);
router.post('/refresh',refreshUserToken);


module.exports = router; 