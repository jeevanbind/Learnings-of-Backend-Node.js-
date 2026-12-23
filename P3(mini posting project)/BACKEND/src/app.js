const express = require('express');
const multer = require('multer');
const postModel = require('./models/post.Model');
const uploadFile = require("./Services/storage.service");
const cors = require("cors"); // aur isse bhi hum middleware ke liye use karte hai

const app = express();
app.use(cors()); // Add CORS middleware
// Coming here after interacting with post.module.Js
app.use(express.json());//middle ware(hum is ka use karte hai taki express ke liye data readable hoo but ye khali raw data ko readable banata hai form-data ko nahi) iske liye hum alag middle ware use karte hai
                        //hum yaha pe multer middleware ka use karte hai , usse install karna padta hai(npm i multer) phir usse require bhi karna padta hai, multer ke help se express form-data ko padh paiga
const upload = multer({storage: multer.memoryStorage() })

// "app.post... create karne ke baad hi postman pe jana hai " postman pe body phir form-data pe jana hai
app.post('/create-post',upload.single("image"), async (req, res) => {
// "upload.single("image")" isse multer ke liye add kiya hai aur jo string pe image hai wo postman ke body ke ander form-data ka key hai jo hamne hi likha hai(image)

    console.log(req.body);//for caption
    console.log(req.file);//for image file
    // after this we will get caption and image file data and here "buffer" is our actual file data aur isse hi hame upload(setup) karna rahe ga imagekit pe , iske liye pehle imagekit docs website pe jaa ke "Nodejs " pe click karo github ka page open hoga , waha pe installation se "image kit" ko copy karange jo ki "npm install @imagekit/nodejs" , now Currently we are using Image kit as our cloud storage provider but later we can change our cloud storage provider because sometimes other companies gives better options like in the services in the pricings (i.e Cloud storage provider is not fixed and we and change it later) Therefore the codes for this  not fixed Cloud storage services are written in different files/folders  , so services folder in src and storage.service.js file in service folder
    const result = await uploadFile(req.file.buffer);


   // (1)console.log(result); 
   const post = await postModel.create({ //((2)) database me dalne ke liye
    image: result.url,
    caption: req.body.caption
   })

   return res.status(201).json({
      message:"Post Created Successfully",
      post
   })
})

app.get("/posts", async(req , res)=>{
   const posts = await postModel.find() 

   return res.status(200).json({
      message:"Posts fetched successfully",
      posts
   })
})
   
// })


module.exports = app;