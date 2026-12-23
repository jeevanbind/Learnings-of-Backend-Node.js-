// ek model ya schema again require mongoose in models after db , 
// While working with database there are two rules 
// 1. To store anything in database to data kaisa dikhne wala hai wo pehle se hi apne database ko batana padta hai matlab schema batana padta hai eg (note schema code in(const noteSchema))

const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
 title:String,
 description:String,
//  age:Number
})

const noteModel = mongoose.model("note", noteSchema)
// why we create model(noteModel) ,agar tumhe database me kuch bhi operation perform karna hai related to note(CRUD Operation) to hame model create karna padta hai , ye operation bina model create kiye bhi kar sakte hai par code bohot jyada likhna pade ga aur repetative code bohot jyada likhna pade ga , aur yahi chij bohot eazy ho jata hai model create karne ke baad
module.exports = noteModel
// phir note model ko export karke app.js me require karna hai