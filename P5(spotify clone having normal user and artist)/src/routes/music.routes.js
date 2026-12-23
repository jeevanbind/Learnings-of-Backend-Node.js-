// ise app.js me require bhi karna hai


const express = require('express');

// music.controller me pura code likhne ke
const musicController = require("../controllers/music.controller")
// middleware
const authMiddleware = require("../middlewares/auth.middleware")
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage()
})


const router = express.Router();

// music.controller me pura code likhne ke baad
// router.post("/upload", musicController.createMusic)
// After requiring and uploading multer
router.post("/upload", authMiddleware.authArtist, upload.single("music"), musicController.createMusic)

// music routes aur controller me code complete karne ke baad , ab postman pe "localhost:3000/api/music/upload" multer ki bhi jarurat pade gi 'npm i multer' phir ise music.routes me require bhi karna hai , phir music upload karne ke liye postman me body ke form data me aur muisc download karne ke liye pixabay ka use karange , matlab formdata me title dene aur music upload karange 

router.post("/album",authMiddleware.authArtist, musicController.createAlbum)
//music routes aur controller me code complete karne ke baad ab postman pe "localhost:3000/api/music/album" aur body ke ander raw format me 

module.exports=router;