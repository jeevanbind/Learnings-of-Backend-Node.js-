// logic defination

/* 
req.body
username=a
email=b@b.com

query={
   username: a,
    email: b@b.,
} mofify...
 
query = {
    $or:[
     {username:c},
     {email:b@b.com}
    ]
}

user 1
username a
email a@a.com

user 2
username b
email b@b.com

we dont have user requested in query therefore we use "$or" operator it having array('[]') and multipe conditions ('{}') or says if any one of the multiple conditions satisfy tthen return the user , here 1 user will be returned user b , 
*/

const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerUser(req, res){
    const { username, email, password, role="user" } = req.body;

    const isUserALreadyExists = await userModel.findOne({
        $or:[
            {username},
            {email}
         ]
    })

    if(isUserALreadyExists) {
        return res.status(409).json({message:"User aleady exists"})
    }

//   HAsh creating , here plaintext password will be hashed and 10 (10 is salt) Add a unique random each password before hashing makes rainbow table and brute force attack far more difficult and time consuming for attackers and can be delayed for 1000 years
const hash = await bcrypt.hash(password, 10)


    // if user not already exists then create one 

    const user = await userModel.create({
        username,
        email,
        password: hash,
        role
})
// token create karne ke liye pehle jwt ko require karange phir website se secret key copy karke pehle '.env' me paste karange

const token = jwt.sign({
    id: user._id,
    role: user.role,
}, process.env.JWT_SECRET)
    // sir ne bola tha ki token create karte time 2 proper must hai , 1.data user ka hona cahiyea 2.data unique hona cahiyea , pichle time humne dusra liya tha iska matlab atlest ek aisa data use karna rehta hai jo unique hoga yaha id unique hai aur role user ka hi hai 
    res.cookie("token", token)

    res.status(201).json({
        message:"User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
        }
    })


}


// "registerUser" ko complete karne ke baad abb hame authentication wale api complete karne honge
// You have seen in many websites where we can login through username and password, telephone number and password, gmail and password uh same thing we are going to develop here 

/* 
req.body ={                  
     username=a,                                          
     email:undefined,  
     password:test

        or

     username=a,                                          
     email:undefined,  
     password:test
}
 
// $or operator me koi ek condition bhi agar satisfy kare to bhi valid hai

query = {
    $or:[  
     {username:a},
     {email:undefined}

        or

     {username:undefined},
     {email:a@a.com}
    ]
}

//user 1 or 2 me se jiska bhi username ya email match kiya wo valid hoga authentication ke liye
user 1
username a
email a@a.com

user 2
username b
email b@b.com

//isi ko hame code me implemant karna hai baki ke postman wale code auth.routes me hai 
*/
async function loginUser(req, res){

    const {username , email , password} = req.body;

// username, email
const user = await userModel.findOne({
    $or:[
        {username},
        {email}
    ]
})
// if not user
  if(!user){
    return res.status(401).json({message:"Invalid credentials"})
  }

//   checking passwod
  const isPasswordValid = await bcrypt.compare(password, user.password)

//   if password is wrong
  if(!isPasswordValid){
    return res.status(401).json({message:"Invalid credentials"})
  }

  //if password is correct
  const token = jwt.sign({
    id: user._id,
    role: user.role,
}, process.env.JWT_SECRET)

res.cookie("token", token)

res.status(200).json({
        message:"User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
        }
    })




}






// loginuser also exported

module.exports={ registerUser, loginUser }