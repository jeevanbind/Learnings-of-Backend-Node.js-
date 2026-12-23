const mongoose = require("mongoose");

async function connectDB(){

    await mongoose.connect(process.env.MONGO_URI) //("mongodb+srv://completebackend:Jeevan%40123@cluster0.fbctvjq.mongodb.net/project-1") pehle ye tha , starting me yahi likhna hai

    console.log("Connected to DB")

}

module.exports = connectDB