const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "people.json");

const loadInfo = () => {
  try {
    const dataJson = fs.readFileSync(filePath).toString();
    return JSON.parse(dataJson);
  } catch {
    return [];
  }
};
const saveData = (allData) => {
  const allDataJson = JSON.stringify(allData);
  fs.writeFileSync(filePath, allDataJson);
};

const addPerson = (fname, lname, age, city) => {
  const allData = loadInfo();
  allData.push({ fname, lname, age, city });
  saveData(allData);
};


module.exports = { loadInfo };
module.exports = { loadInfo, addPerson };