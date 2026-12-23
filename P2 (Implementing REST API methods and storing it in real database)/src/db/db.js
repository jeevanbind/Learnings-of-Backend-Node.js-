// Writing logic required to connect server from database 
//  install npm i mongoose

const mongoose = require("mongoose") ;

async function connectDB(){

   await mongoose.connect("mongodb+srv://completebackend:Jeevan%40123@cluster0.fbctvjq.mongodb.net/halley")
 // this mongoose.connect method connects the server to the database, but it needs uri (Copied from Compass Mongodb by clicking(Copy connection string)) and paste it here , but This URI is up to the cluster(we don't connect server with cluster We connect the server to the database inside the cluster) and we want data of the cluster , sso after uri(mongodb+srv://completebackend:Jeevan%40123@cluster0.fbctvjq.mongodb.net/) we will add the name of the data base , and if the database doesnot exists it will create it by itself
   console.log("Connected to DB")
 //    Why we use "await" = System server and Database server are two different servers , They work individually and we don't know how much time they will take while connecting each other Based on their network speed server maintenance etc , so "await" simply means wait until the "mongoose.connect" method connects the server to the database , and async comes complimentry

}
// The final action that connect the server to database is called on server.Js by exporting the function connectDB and requiring it on server.js and also calling it connectDB()
module.exports = connectDB ;