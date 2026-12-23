// learning RestAPI methods
// Production level pe server create karne ke liya pehle seperate src folder create karte hai phir app.js naam ka file create karte hai
// app.js kahli server create karta hai server ko start karne ke liye alag se root folder me server.js naam ka folder create karne padta hai 
// server jo app.js file me create kiye hoo usse export krna hai server.js me
const express = require('express')

const app = express()
app.use(express.json())// jabhhi tumhe data req.body me cahiyea tab hame ek "middleware" use karna hota hai
// to "middle " karega kya , ki jo bhi data postman se body ke andar bhej rahe ho raw format ke ander yaha pe is data ko express ke liye read able bana deta hai
// matlab ki bydefault express jo bhi data body ke ander aane wala hai usko read nahi kar sakta (uske pass utni capacity hi nahi hai) isliye hum middleware use karte hai ,ki jo bhi data body ke ander aaiga us data ko hum read kar sake

// multiple notes create karne ke liye array use krange
// using post api to send data from frontend to backend 

const notes=[]   // notes data is stored in (const notes=[]) runs in system processer but stores in system ram(random access memory), ab hota kya hai ki jaise hi tum server ek baar band karte hoo, program chalna band ram aur processer bhi uske liye chalna band , to agle baar jab server start hoga to isse ek nai ram milege ab us new ram me purane value to rahe gi nahi ,kyuki wo randomly assign hote hai(ram) to jo pichle value hogi jisme notes apni purane value store kar raha hoga wo to chali gai, to ab new ram rahegi to isme notes ki jo initial value hone wli hai ussi ke saath store kiya jaiga,lekin ab yaha pe problem hai ,ki bhai hamesha aisa thodina hoga ki server ek baar apka band hua aur stored data clear ho gaya ,ye hum afford hi nahi karsakte isliye hum database ka use karte    
/*api = POST . api name = notes*/ 
// ab mujhe frontend se data bhejna hai backend pe to ya abhi browser se nahi bhej sakte (bheja ja sakta hai par baad me jab frontend bohot aacha se create kar loge , abhi to hum bacend seekh rahe hai to frontend nahi hai hamare pass) uske pehle hum ek alag applixation use karte hai "postman" 
// actually me postman hota kya hai , jabtak backend ka development phase chal raha hota hai tabak postman ak use kar rahe hota hai , postman ek frontend ki tarah act kar raha hota hai , aur api testing mai(data aaya nahi aaya , etc) eg yaha notes ek api hai   
app.post('/notes' , (req, res)=>{
    notes.push(req.body)

    res.status(201).json({
        message:"note created successfully"
    })
})

// GET /notes
// To get data from server to frontend
app.get('/notes',(req, res)=>{

    res.status(200).json({
        message: "notes fetched successful1y",
        notes:notes
    })

})

// elete /notes/:1(index number , to be deleted) , node.js ko bata padta hai ki pure server me kaun dynamic hai(uske liye hum : ka use karte)
app.delete('/notes/:index',(req, res)=>{
//:index ki value access karne ke liye
const index = req.params.index /* 1 */

delete notes[index]

res.status(200).json({
    message:"note deleted successfuly"
})

})

app.patch("/notes/:index", (req, res)=>{

    const index = req.params.index 
    const description = req.body.description   //reads

    notes[ index ].description = description   //updates

    res.status(200).json({
        message:"note updated successfully" 
    })
})

// hum kuch bhi code yaha pe likh rahe hai usp0 update karne ke liye baar baar node server.js karna pad raha hai to usko fix karne ke liye (command:npx nodemon server.js) use karte hai , par uski ke baat ke agar chote se chote change pe bhi pura server restart hota hai


module.exports=app