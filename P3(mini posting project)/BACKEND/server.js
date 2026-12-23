// 1.src folder then app.js file in src 2.server.js file in root 3.another folder in src named db and another file in db , named db.js to inplement db we have to install ("npm i mongoose")
// We're going to create a post uploading project where we can upload our photos with caption and later we can see it through feed(Using REST API methods like post get) ,  Share the image which we will upload in a check will not be saved in our database Our database will only store the URL and the actual image will be stored on cloud storage provider and it will provide the link of the image(image -> Cloud storage provider -> URL)
// agar hum DB me kuch bhi create karte hai to hame pehle DB ko batana padta hai ki wo ki wo kaisa dikhta hai (i.e schema) iskiye hum src ke ander ek folder models ke naam se aur model ke ander ek file post.model.js create karange iske baad app.js me ja ke post api create karange
// after this we will get caption and image file data and here "buffer" is our actual file data aur isse hi hame upload(setup) karna rahe ga imagekit pe , iske liye pehle imagekit docs website pe jaa ke "Nodejs " pe click karo github ka page open hoga , waha pe installation se "image kit" ko copy karange jo ki "npm install @imagekit/nodejs" , now Currently we are using Image kit as our cloud storage provider but later we can change our cloud storage provider because sometimes other companies gives better options like in the services in the pricings (i.e Cloud storage provider is not fixed and we and change it later) Therefore the codes for this  not fixed Cloud storage services are written in different files/folders  , so services folder in src and storage.service.js file in service folder
// url of database ("mongodb+srv://completebackend:Jeevan%40123@cluster0.fbctvjq.mongodb.net/project-1") or Private key generate from image kit and used in "storage.service.js" is very sensitive data any one accessed this  passward can damage it by deleting , adding or selling data to overcome this we create a seperate file in P3 named ".env"
// .ENV KE ANDER tum VARIABLE TO CREATE KARTE Ho (IMAGEKIT_PRIVATE_KEY , etc) lekin use karne ke liye ek aur package ko install karna padta hai ("npm i dotenv") phir server.js me require karna padta hai(import nahi karna hai)
//  iske baad hamara image (" Imagekit cloud storage provider") pe store hoga aur mongo Compass me khali uri store hoga
// Then we will create a Folder named "BACKEND" and put all files into that folder , also we will create a folder named "Frontend" and create frontend for our backend ,
// now , we will integrate frontend and backend using axios package ("npm i axios") and we will use it in frontend to send data to backend and get data from backend , iskeliye hum feed.jsx me se get method ke saath /posts wale api call kari hai(BACKEND ) , ab karna kya hai ki jo database ke ander jitna bhi post ka data save hai wo sare posts ka data hame show karne hai feed page pe , iskiye liye hum same get method ki api(localhost:3000/posts) call karange hamare react ki application se(feed.jsx pe jaa ke) api hame return degi post ka dta aur us post ke data ko hum usse feed me show kara rahenge , post ka data matlab "posts.map" aur post ka jobhi data aaiga usse "setPosts" variable pe set karadenge phir wahi dta hum yaha pe render kar rahe honge uske liye hum frontend me hum axios ko installkarange("npm i axios") aur usse import karange feed.jsx me (feed me ek aur hook use karange "useEffect" taki hamare jo api rahegi wo ek baar call hoo agar useEffect nahi use kiya to api multiple times continously call hoti rahe ge)aur uske baad hum use karange get method ke saath api call karne ke liye
// useEffect use karne ke baad hume ek by default (in built) security error aa rahi thi ki "Access to XMLHttpRequest at 'http://localhost:3000/posts' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource."(ye security hame frontend me backend se data request karne nahi degi yaniki backend se kuch bhi data frontend pe aane nahi degi) iska solution ye hai ki hum backend me jaa ke ek package ko terminal pe install karange ("npm i cors" aur isse hum middleware ke liye use karte hai) aur usse import karange app.js me aur use karange "app.use(cors())" middlewere hai , isse hume ye error nahi aayegi , aur yaha hamne axios ke help se get/posts me jitne bhi data the unhe frontend pe render kar diya , aur last me useEffect me jo console.log hai usse bhi change karma hai
// ek api humne integrate kardi hai ab hame dusri api method integrate krne hai "post" in CreatePost.jsx file
// 

require("dotenv").config(); //(3)jaha jaha passward tha waha dusre code likhna hai , isse top pe likhna pada kyu ki error aa rha tha

 
const app = require("./src/app"); //(1)
const connectDB = require("./src/db/db"); //(2)



connectDB(); 

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})