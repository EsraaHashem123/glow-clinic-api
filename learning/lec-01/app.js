const fs = require("fs");
const path = require("path");

const { studentName, courseName } = require("./data1");

console.log("Student Name:", studentName);
console.log("Course Name:", courseName);

const filePath = path.join(__dirname, "data.txt");

fs.writeFileSync(filePath, "Hello Esraa!");
fs.appendFileSync(filePath, "\nWelcome to Node.js!");

console.log(fs.readFileSync(filePath).toString());