const userModel = require('../models/user.model');
const jwt = require("jsonwebtoken");


async function registerUser(req, res) {
    const { username, email, password } = req.body;

    // Converting error into a representable manner to frontend By creating a function and using it 
    const isUserAlreadyExists = await userModel.findOne({
        email
    })
    
    if (isUserAlreadyExists){
        return res.status(409).json({
            message: "User Already Exists"
        })
    }

    // creating users
    const user = await userModel.create({
        username, email, password
    })

    // creating token
    const token = jwt.sign({
        id:user._id
    }, process.env.JWT_SECRET)

    res.cookie("token" , token )  //(2) uper ke token ko hum cookies me store karte hai ,token naam se cookie store kar rahe mama naam se bhi karsakte
    
                                  // ye cookie client side pe hoga jaise abhi postman me right middel coookies naam se hai
    res.status(201).json({
        message:"User registered successfully",
        user,
      //token(1)
    })
    //pehle req.bdy se data leke use register karange phir usse tken assign karange
    //iske baad postman pe jaa ke "localhost:3000/api/auth/register" Body ke raw me (" { "username":"test_username","email":"test@test.com","password":"test"} ") ye 3 likhne ke baad send pe click karke user ke data ke saath ek token bhi mile ga , 
    // ab kya hoga hi user jo bhi request karne walah hai usme ye particular token share karange par hum response me token wapas nahi bhejte usme hum "cookies ka use karte hai" cookies kya hota hai , cookies storage browser me ek aise storage ka type rahta hai jisme jo tumhara server hai wo directly cookies ko access KAR SaKTA hai, matlab kya cookies ke ander agar kuch bhi tumne store karke rakha hoo ga to server cookies storage ke ander jitna data rahe ga us pure data ko padh sakta hai sath hi sath server us data ko modify bhi kar sakta hai(naye data ko add ya remove bhi kar sakta hai) , ek line me ("cookies storage ka admin access hota hai tumhere server ke  pass") , aur jo bhi data tum cookies ke ander save karoge wo data server ke ander jiaga hi jaiga aur har request ke saath jata hai 
    // par abhi hum postman ka use karange cookies ke liye cookies me jo bhi server data store karega wo app yaha pe dekhn sakte same storage humko postman me bhi multi hi , Humne token ko response mein use  kiya hai lekin Ham token ko response mein save nahin karate cookies mein karte Hain, cookies ke andar save kar sakte hain lekin agar express server mein hamen cookies ka use karna hota Hai ,uske liye ek middleware ki jarurat padati hai named ("npm i cookie-parser") package instal karna padta hai, phir isko as a middleware app. js me require karke use karte hai , jabtak tum middleware nahi lagaoge tabtak("cookie-parser") tumhara server access nahi karpaiga cookies me yaa tho kuch bhi cookies ke ander store nahi karpaiga   
    //  ab cookies ko alag se likhna padega  
    //  


    // register user ko aur aache se bana rahe
    // uske liye register me kur kuch bhi assign karna padega , Hamare about register user mein ek problem hai ki Ham jitne bar bhi user create karenge vah same name email or password use karke create ho sakta  Hai jo user ko identify karne me problem deta hai, jo ki ek problem hai ,eg Aisa Instagram mein nahin hota
    // iskeliye hum user.model me ja ke userSchema me code update karte hai , Ise pahle to Ham database level per implement karte Hain aur isse check karne keliye postman pe ja ke often sned click krte
    // Various security concerns ke vajah se jo bhi error create hua Hai hamare duplicate email enter karne se usse Ham frontend pe nahin dikha sakte ,to iske liye hum auth.controller me hi ek function create karte hai(" isUserAlreadyExists ")

    // hum post.routes hamne isliye create kiya hai taki hum khli loged in user koo ki post karne ke liye allow kare aur token verify kar sake  
    // ab hum token ke bare me samajhte hai , uake liye hume route ke ander ("post.routes.js") naam ke file create karna hai aur code likhna hai , uske baad postma n pe ja ke ("localhost:3000/api/posts/create") pe body ke raw format me (" {"image":"kuch image","caption":"test_caption"} ")# ab hum cahte hai ki khali logined user hi post create karsake , kaunse user ne login kiya hai usse pata karne ke liye hum cookies ke ander token check check karte hai user ka, uske liye hum 2 chij check karte hai ,("1. Token hai ki nahi 2.hai to check karna hai ki token hi to galat nahi kyuki server ka created token authorized hai aaur duska koi unauthorized , aur ye pata karne ke liye ki token server ne hi create kiya hai hum 'jsonwebtoken ka hi use karte hai' aur usme 'jwt.verify(token, process.env.JWT_SECRET)'ye code likhte in post.routes ") uske liye hum post.routes me ("  const token = req.cookies.token; if (!token){res.status(401).json({ message: "Unauthorized" }) jwt.verify(token, process.env.JWT_SECRET)} , aur agar token modified hua to error show hoga ") code likhna aur import karna nahi bhulna hai (" const jwt = require('jsonwebtoken'); ") aur agar token modified hua to error show hoga aur agar nahi hua to ek chij return karta hai (" const decoded ") decoded ke baad agar post ke send karte hia to (" id(auth.controller me ,token create karte time  "const token" ki id yaha console hoti hai or hum isse bhi verify karte hai kyu ki jabhi hum ek naya user create karte hai tab har ek user ki ek unique id database me create aur store hoti hai isse implement karne ke liye hum pehle post.routes me require ('const userModel = require("../models/user.model");')karte hai phir "try" me "user" ko add aur console  karte hai taki user ko bhi verify kar sake aur find bhi(taki pata chal sake ki ki request kis user pe pass se aa rahi) ) aur iat(token kab create hota hai uske timing hoti hai  ) milta hai ")
}


module.exports = { registerUser }; // {registerUser} function ko export karna hai aur auth.routes.js me use karna hai require karke