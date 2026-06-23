const express = require('express');
const authController = require('../controllers/auth.controller');


// const router = express(); // this will create whole express app. so we willnot use it. use better one
const router = express.Router(); // creates mini router object

router.post('/register',authController.userRegisterController) // login hum controller m likhege

router.post('/login',authController.userLoginController);


module.exports = router;
