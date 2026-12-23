const express = require('express');
// requiring from notes.model.js
const noteModel = require("./models/notes.model")

const app = express();
app.use(express.json()); // middleware

//api
// Now we will show data in database, Using post get delete patch
app.post("/notes",async(req,res)=>{

    const data = req.body // req.body me data tabtk nahi aata jabtak middleware use na karlo
    await noteModel.create({    // abhi yaha noteModel ka use hoga kyuki operation ('create') use ho raha hai , await ,async bhi use hoga kyuki server se data database tak kabtak jaiga pata nahi
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        message:"Note created"
    })
})

// jitne bhii notes create hue hai un sabhi notes ko fetch karne ke liye get api create karni hai
app.get('/notes', async(req,res)=>{

    const notes = await noteModel.find() //find [gives data in array of object]operation jitne bhi notes hai sare laa ke deta hai aur usko hum notes me store krte hai aur agar available nahi hai to empty array dega "[]"
    /*  
    const notes = await noteModel.findone({  //find operation returns array of object even if there is single note but findone returns single object aur agar available nahi to "null" dega
        title:"test_title"
    })
    */
    res.status(200).json({
        message:"Notes fetched successfully",
        notes:notes
    })
});

app.delete("/notes/:id" , async (req, res)=>{

    const id= req.params.id

    await noteModel.findOneAndDelete({
        _id: id
    })

    res.status(200).json({
        messsage:"Note Deleted Successfullly"
    })
})

app.patch("/notes/:id" , async(req, res)=>{
    const id = req.params.id
    const description = req.body.description

    // findOneAndUpdate demands 2 object "findOneAndUpdate({},{})" 1.Kiske bases pe find karna hai (eg yaha pe id ke baises pe ) , aur 2. exactaly kya update karna hai
    await noteModel.findOneAndUpdate({_id:id},{description: description})
    
    res.status(200).json({
        message:"Note updated successfully"
    })
}) 
 



module.exports = app;