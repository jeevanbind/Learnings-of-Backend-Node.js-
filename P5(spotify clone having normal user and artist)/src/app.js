const express = require ("express");
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const musicRoutes = require('./routes/music.routes');



const app = express();
app.use(express.json()); // middleware
app.use(cookieParser()); // middleware

//use bhi karna jai
app.use('/api/auth', authRoutes); // using prefix
app.use('/api/music', musicRoutes)


module.exports = app;

