const express = require('express');
const jwt = require('jsonwebtoken');
const userModel = require("../models/user.model");

const router = express.Router();

router.post("/create",async (req,res)=>{
//  (2)
    const token = req.cookies.token;

    if (!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    try{
//  (1) jwt.verify(token, process.env.JWT_SECRET)

// (2)
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
       // (2)
    const user = await userModel.findOne({
        _id: decoded.id
    })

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