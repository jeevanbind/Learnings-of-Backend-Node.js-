const app = require("./src/app")
const connectDB = require("./src/db/db")

connectDB()


app.listen(3000, ()=>{
    console.log('server is running on port 3000')
})
// We have while connecting server to database we have to write those logics in another file , for this ,in src create db folder and db.js file in db folder 
// so , To store data into the database we have to Tell the database how the data looks , This process is called as schema creation , schema create karne ke liye bhi ek nnaya folder models naam se src me aur note.model.js file model folder me banana padta hai   