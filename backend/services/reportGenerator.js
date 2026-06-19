const fs = require("fs");
const { Parser } = require("json2csv");

const generateCSV = (data, filePath) => {
  if (!data || data.length === 0) {
    fs.writeFileSync(filePath, "");
    return;
  }

  const parser = new Parser();

  const csv = parser.parse(data);

  fs.writeFileSync(filePath, csv);
};

module.exports = generateCSV;