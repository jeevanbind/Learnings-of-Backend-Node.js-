// har ek request ke saath ek token jaiga , agar 1000000 request hai to 1000000 token , 
//ye ek imp rule hota hai authentication system aur isse follow karna padta hai , aur isse hi hum implement karne ja rahe , iske liye hume sabse pehle ek user ko register karna hai hamare application pe, ab register karne ke liye uska data save karna rahe ga , data save karne ke liye hamare database me ek "model" create karna rahta hai(src ke ek "models" naam ka folder aur models ke ander ek file "user.model.js" naam se) iske baad kuch api develop
//karni hai jisme user ko register kiya ja sakta hai phir user ka data save karenge database me aur database me save karne ke baad ek token create karange aur us token ko user ko dena padega , pehle hum 'api' ko app.js me cretate karte the , ab hum src me ek folder named ("routes") ke ander ek file named("auth.routes.js") ek register api kind of authentication api ke category me fall hoti hai isme create karange

// pehle hum app.js hum likh paa rahe the ("app.post..........") par isme to hamare pass app.js nahi hai , hum app.js require karne ka bhi soch sakte hai par hum aisa nahi karte , yaha pe hum express ko require karne ke baad router create karange phir usse export kardenge , phir is router ke help se router create karange
// yahi pe chije aur thodi complex honge , api kaun kaun se honge hum yaha batainge aur api ka logic kya ye kahi aur file me likha hoga , (app.js me middleware use karna padega router me use karne ke liye) , i.e logic likhne ke liye hum src ke ander ek folder named ("controllers") ke ander ek file named ("auth.controller.js") create karenge aur usme logic likhenge , aur fir usse router me use karenge , auth.contoller se logic import karne ke baad auth.routes me require karke bhi nahi chalne wale kyu ki ye jo post api apne create kiye ho auth.routes me par apka server create hota hai app.js me , to iske liye hume app.js me auth.routes ke location ko require karna hai aur use bhi karna hai(code se) 

const express = require('express');
const authController = require('../controllers/auth.controller'); //required

const router = express.Router(); // route creation

//POST /api/auth/register
router.post("/register",  authController.registerUser) 

// router.post("/register", (req, res) => {
//         const { username, email, password } = req.body;

// GET /api/auth/test
router.get("/test", (req, res)=>{
    console.log("Cookies : ", req.cookies)
    res.json({
        message: "Test route",
        cookies: req.cookies
    })
})
// })

module.exports = router;