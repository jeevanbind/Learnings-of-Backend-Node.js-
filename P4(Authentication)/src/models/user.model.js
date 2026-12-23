const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    username: String,
    // register user ko aur aache se bana rahe 5:38:08
    //  email:String,
    email: {
        type: String,
        unique: true
    },
    password: String
})


const userModel = mongoose.model('user', userSchema);

module.exports = userModel;