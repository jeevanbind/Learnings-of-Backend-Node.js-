const mongoose = require('mongoose');



const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },

    email:{
        type: String,
        required: true,
        unique: true,
    },

    password: {
         type: String,
         required: true,
    },

    role:{
        type: String,
        enum:['user','artist'], //2 value ko enum ke through batate hai , koi ek hi value hogi aur 3ri nahi hogi
        default:'user',
    }
})


const userModel = mongoose.model("user", userSchema)

module.exports = userModel;