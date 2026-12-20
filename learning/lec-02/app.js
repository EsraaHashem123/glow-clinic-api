const validator = require("validator");

console.log(validator.isEmail("israa@gamil.com"));
console.log(validator.isEmail("israa hashem  gamil.com"));

// const command = process.argv[2];
// if(command==="add"){
//     console.log("you added an item");
// }else if (command==="delete"){
//     console.log("you deleted an item");
// }else {
//     console.log("Error");
// }

const yargs = require("yargs");

yargs.command({
  command: "add",
  describ: "to add an item",
  builder: {
    fname: {
      describe: "first name ",
      demandOption: true,
      type: "string",
    },
    lname: {
      describe: "lastname",
      demandOption: true,
      type: "string",
    },
  },
  handler: ()=> {
    console.log("you have already added an item");
  },
});
yargs.parse();
