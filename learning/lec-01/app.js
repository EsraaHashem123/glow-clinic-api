const fs= require("fs");

const { studentName, courseName } = require("./data1");

console.log(fs.readFileSync("./learning/lec-01/data1.js").toString());


console.log("Student Name:", studentName);
console.log("Course Name:", courseName);
fs.writeFileSync("data.txt", "Hello Esraa!");
fs.appendFileSync("data.txt", "\nWelcome to Node.js!");

