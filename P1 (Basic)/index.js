// video topic sequence
// index , server , api restapi , postman application, middleware , ram database mongodb ,


// packages are the pre written code which we can use in our project, we can install packages through npm (node package manager) which comes with node js, we can also create our own packages and share it with others through npm.
// hum javascript ka use karte hai backend se connect hone ke liye aur js ko run karane ke liye hume node js ki jarurat pade gi , we will run the code of js through node js, so we have to install node js in our system(from , website;node js download ), after installing node js we can run the code of js through terminal or command prompt(eg . npm install cat-me(package)).
// run command Prompt: node index.js
// it just prints a random cat face in the terminal, we can also use this package to print a random cat face in our website or web application.
// we just seen the example of packages , agar npm js website se code mere system pe aaya hai to who node_modules(folder) pe ja ke store hoga is process ko package installation bolte hai
// package.json is using a particular package in our project, it contains and maintains the information about the packages which we are using in our project, it also contains the version of the package which we are using in our project, it also contains the dependencies of the package which we are using in our project, it also contains the scripts which we can run through npm command, it also contains the name of the project and version of the project, it also contains the author of the project and license of the project.
// here we just used the cat me package but it depends on yargs , yargs depends on camelcase and so on this chain is managed by package-lock.json file
const catme=require("cat-me");
console.log(catme());