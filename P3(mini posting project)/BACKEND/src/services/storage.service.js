// we make  this file separately  because we can change our cloud service provider later on basis of services and pricing
// i.e jis bhi Cloud storage provider ka use kar rahe hoge uska code yaha likhoge
const ImageKit = require('@imagekit/nodejs')


const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,  // "private_D/ZgkgvjW2Orshq85bBz...=",
    //  PEHLE YE THA(starting me yahi likhna hai)
})

async function uploadFile(buffer){

    const result = await imagekit.files.upload({
        file:buffer.toString("base64"),
        fileName:"image.jpg"
    })
    return result;
}

module.exports = uploadFile; // will be required in app.js