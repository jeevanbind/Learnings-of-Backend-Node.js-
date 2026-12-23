const express = require('express');
// come here After completing auth controller codes
const authController = require("../controllers/auth.controller");

const router = express.Router();

// api creation and logic will be create in controller
// authController.registerUser ko baad me dala hai create karne ke baad
router.post('/register', authController.registerUser)
// authController.registerUser add karne ke baad postman ke " localhost:3000/api/auth/register " ke body ke raw me 2 user add karange ek normal aur ek artit {"username":"test","email":"test@test.com","password":"test""},"{"username":"test_2","email":"test_2@test.com","password":"test_2","role":"artist"} phir music.routes ,controller create karme ke bad ye donoko test karange

router.post('/login', authController.loginUser)
/*
authController me loginUser  add karne ke baad postman ke " localhost:3000/api/auth/login " ke body ke raw me " 
{
"username":"test",
 "password":"test123"
}
 // We have Correct username but incorrect password therefore it will give error  

{
"username":"test",
 "password":"test"
}
 // Here we have both correct so it will not give error
// Also if we try to do it with email
{
 "email":"test_2@test.com",
 "password":"test_2"
}

*/



module.exports = router;