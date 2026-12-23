// // to run the main server file we have to run the command (1.npm init -y[initiate node.js application] 2.npm install express) in terminal or command prompt and node server.js to make it live
// // iska kaam hota hai server ko st karna


// const express = require("express");

// const app = express();  //server instance create ka rahe hai
// //req - kuch bhi data frontend se aa raha hai backend pe to wo data aap sirf request ke help se hi access kar sakte ho baki dusra tarika nahi hai express me
// // 
// app.get("/", (req, res) => {
//   res.send("Hello World");
// });

// app.get("/about", (req, res) => {
//   res.send("About Page");
// }   );



// app.listen(6969) //server start karne ke liye listen method ka use karte hai, 6969 is the port number on which server will run

// // api section
 const app = require("./src/app")

 app.listen(3000, () => {
  console.log('server is runnning on port 3000');
 })

// mongoDB database
// register/signin to MongoDB.com website , As MongoDB database opens After regster/signin It shows the option 'create a cluster' So what is cluster (It is lierally a physical machine where we can configure how much CPU, RAM or storage will be assigned) to use mongodb database firstky we hve to create cluster
// Mongodb is also a type of server(database server)
// lets say my systems server is in Bhopal and my database server is in Mumbai(As I selected while uh registering in mongodb database) then Firstly I have to connect my systems server and mongoDB database , 
// so now after creating database in our system we don't Want other random systems to enter in our database so here security comes in , Overcome this a particular IP address is given to our system (i.e we tell our database to Only Connect with the particular IP address of our system and reject others) ,so Network Access layer in Security section of Mongodb does the role of allowing only familiar (IP)network , Then we have to create IP address and new database user , Then also we have to download 'mongo DB compass download (GUI)' from the 'product seciton' From the original website mongodb.com
// What is Mongodb Compass , It is just a tool used to 'see' cluster and databases in cluster and data present in the dataset
// Then we have to connect this compass MongoDB database to the cluster we have created named 'Cluster0' , For this open mongo DB compass then click " Add new connection" , for uri Open Mongo DB Atlas go to Custers Then click Connect in the created cluster "Cluster0"  , Then click Compass , And go to "I have Mongodb Compass installed" Then copy the connection string and paste it to the URI , Then we have to change the whole '<db_password>' part of uri with he real passward created while creating database
// "Failed to connect to cluster0.fbctvjq.mongodb.net" Is this connection error shows in compass then click cluster and in find this " Current IP Address not added. You will not be able to connect to databases from this address. " and click add current ip address and it will be connected
// Jeevan@123 Yeah
// Now we have to connect our systems server to the database( specifically for mongoDB database) to  connect , We have to install a package named(npm i mongoose) in our terminal  