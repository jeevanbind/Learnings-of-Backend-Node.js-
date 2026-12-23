  const jwt = require('jsonwebtoken');

// middleware me 3 parameter hote hai req, res, next
  async function authArtist(req, res, next){

    const token = req.cookies.token;
    
        // if not token
        if(!token){
            return res.status(401).json({message:"Unauthorized"})
        }
    
        // verifying
        try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
    
            if (decoded.role !=="artist"){
                return res.status(403).json({message: " You don't have access "})
            }

            next();

  }catch (err){

        console.log(err);

        return res.status(401).json({message:"Unauthorized"})
    }
  }

  module.exports = {authArtist};
