

const express = require('express');
const authController = require('../controllers/auth.controller'); //required

const router = express.Router(); // route creation

//POST /api/auth/register
router.post("/register",  authController.registerUser) 

// router.post("/register", (req, res) => {
//         const { username, email, password } = req.body;

// GET /api/auth/test  ,dummy testing to see the data in cookies 
router.get("/test", (req, res)=>{
    console.log("Cookies : ", req.cookies)
    res.json({
        message: "Test route",
        cookies: req.cookies
    })
})
// })

module.exports = router;