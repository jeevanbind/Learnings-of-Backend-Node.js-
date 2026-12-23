const mongoose = require('mongoose');


async function connectDB() {
// kabhi kabhi kya hota hai ki mongoose.connect() function ko call karte waqt error aa jata hai, jaise ki database server down ho ya connection string galat ho. Isliye hum try-catch block ka use karte hain taaki agar koi error aaye to hum usko handle kar sakein aur user ko proper message de sakein.
try{

    await mongoose.connect(process.env.MONGO_URI) 

    console.log('Database connected successfully');

}catch(err){
    console.error('Database connection error:', err);
}


}

module.exports = connectDB;