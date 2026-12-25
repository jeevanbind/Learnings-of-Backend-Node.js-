const musicModel = require("../models/music.model");
// writing album codes
const albumModel = require("../models/album.model");
const {uploadFile} = require("../services/storage.service");
const jwt = require("jsonwebtoken");


async function createMusic(req, res){

    // pehle check karange ki token aa raha hai ki nahi
    const token = req.cookies.token;

    // if not token
    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }

    // verifying
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !=="artist"){
            return res.status(403).json({message: " You don't have access to create a music"})
        }
    
    // agar sare access rahenge to aage badhenge
    // writing music title and uploading music in file at postman
    const {title} = req.body;
    const file = req.file;

    //grmini testing
    //console.log("FILE RECEIVED:", file)

    //ab data ko store karne ke liye image kit ka use karange usko alag se services me store kiya hai, baki ka comment peronalNotes me hai

    const result = await uploadFile(file.buffer.toString('base64'))
    //grmini testing
    //console.log("UPLOAD RESULT:", result);

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: decoded.id,
    })

    res.status(201).json({
        message: " Music created successfully",
        music: {
            id: music._id,
            uri: music.uri,
            title: music.title,
            artist: music.artist,
        }
    })

    }catch (err){

        console.log(err)

        return res.status(401).json({message:"Unauthorized"})
    }

}
// Album creation
async function createAlbum(req, res){
     const token = req.cookies.token;

     if(!token){
        return res.status(401).json({message:"Unauthorized"})
     }

     try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if(decoded.role !=="artist"){
            return res.status(403).json({ message: " You don't have access to create a music " })
        }

        // agar role artist hai to album create hoga
        const {title, musics} = req.body;

        const album = await albumModel.create({
            title,
            artist: decoded.id,
            musics: musics,
        })

        res.status(201).json({
            message:" Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics,
            }
        })

     } catch(err){
        console.log(err);
        return res.status(401).json({message:"Unauthorized"})
     }
}

// exporting album and posting it in music.routes
module.exports = { createMusic, createAlbum }