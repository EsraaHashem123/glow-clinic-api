// const fs = require("fs");
// const path = require("path");
// const person1 ={
//     fname:"esraa",
//     lname:"hashem",
//     city:"cairo",

// };
// console.log(person1);

// const person1json = JSON.stringify(person1);
// console.log(person1json);
// const person1obj = JSON.parse(person1json);
// console.log(person1obj);
// const filePath = path.join(__dirname, "data20.json");

// // Save the JSON text in a file
// fs.writeFileSync(filePath, person1json);

// // Read it back and convert it to an Object
// const savedText = fs.readFileSync(filePath).toString();
// console.log(savedText);
// console.log(JSON.parse(savedText));
const people = require("./people");
const yargs = require("yargs");

yargs.command({
  command: "add",
  describe: "to add a person",
  builder: {
    fname: {
      describe: "first name",
      demandOption: true,
      type: "string",
    },
    lname: {
      describe: "last name",
      demandOption: true,
      type: "string",
    },
    age: {
      describe: "age",
      type: "number",
    },
    city: {
      describe: "city",
      type: "string",
    },
  },
  handler: (argv) => {
    people.addPerson(argv.fname, argv.lname, argv.age, argv.city);
    console.log("person added");
  },
});
yargs.command({
  command: "delete",
  describe: "to delete a person",
  handler: () => {
    console.log("you have already deleted a person");
  },
});
yargs.parse();
