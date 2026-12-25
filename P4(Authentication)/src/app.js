const express = require('express');
const authRoutes = require("./routes/auth.routes")
// reqire karke use bhi karna
const postRoutes = require("./routes/post.routes")
// reqire karke use bhi karna
const cookieParser = require("cookie-parser")


const app = express();
app.use(express.json());
app.use(cookieParser()); // It is a middleware used to access the data stored in the cookies 

// humne "/api/auth" prefix kyu use kiya , auth.routes me jo humne router ke help se "/register" api create kiya huu agar mujhe is api ko use karna hai to pehle mujhe prefix ('/api/auth') lagana pade ga iske baad hum actual api ('/register') ko use kar sakte i.e ("/api/auth/register")use karna pade ga "/register" use karne ke liye 
app.use("/api/auth" , authRoutes)
app.use("/api/posts", postRoutes)

module.exports = app;
