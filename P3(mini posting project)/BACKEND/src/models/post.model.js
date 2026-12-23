const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    image:String,  // Image will be in URL and URL will be in string
    caption:String ,
})

const postModel = mongoose.model("post", postSchema)

module.exports = postModel;

/* 
what is "post"(post in string)
Post is the name of the collection like in previous we had halley
*yeha pe jo alag alag type ka data hota hai use hum alag alag collection me store kar rahe hote hai , ab us collection ka kya naam hota hai use hum string me likhte hai
=>in this project 
we have 
post ={
 image:String,
 caption:String ,
}

later we can also hve

user = {
name:string,
email:string,
passward:string
etc 
}
then we will have "user"

*/