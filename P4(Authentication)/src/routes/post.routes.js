const express = require('express');
const jwt = require('jsonwebtoken');
const userModel = require("../models/user.model");

const router = express.Router();

router.post("/create",async (req,res)=>{
//  (2)
    const token = req.cookies.token;
//agar nahi hai
    if (!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    try{
//  (1) jwt.verify(token, process.env.JWT_SECRET)

// (2)
// agar hai to verify karna hai ki halt to nahi
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    // decoded , mongodb ke generete ki hui unique user id aur iat deta hai , phir id ko hum phir se neeche check karte hai  , to isse double verification ho jata hai 
       // (2)
    const user = await userModel.findOne({
        _id: decoded.id
    })

    // aur agar token modified hua to error show hoga aur agar nahi hua to ek chij return karta hai (" const decoded ") decoded ke baad agar post ke send karte hia to (" id(auth.controller me ,token create karte time  "const token" ki id yaha console hoti hai or hum isse bhi verify karte hai kyu ki jabhi hum ek naya user create karte hai tab har ek user ki ek unique id database me create aur store hoti hai isse implement karne ke liye hum pehle post.routes me require ('const userModel = require("../models/user.model");')karte hai phir "try" me "user" ko add aur console  karte hai taki user ko bhi verify kar sake aur find bhi(taki pata chal sake ki ki request kis user pe pass se aa rahi) ) aur iat(token kab create hota hai uske timing hoti hai  ) milta hai ")


// decoded ke based pe jo user mile ha use console kara rahe
    console.log(user)

        // (1)console.log(decoded)

    } catch (err){ 
        return res.status(401).json({
            message:"Token is invalid"
        })
    }
    // (1)console.log(req.body)

    // console.log(req.cookies)

    res.send("Post created successfully")
})

module.exports = router;