const fs = require("fs");
const { Parser } = require("json2csv");

const splitCSV = (rows, chunkSize = 1000) => {
  let chunkNumber = 1;

  for (
    let i = 0;
    i < rows.length;
    i += chunkSize
  ) {
    const chunk = rows.slice(
      i,
      i + chunkSize
    );

    const parser = new Parser();

    const csv = parser.parse(chunk);

    fs.writeFileSync(
      `./output/chunks/chunk_${chunkNumber}.csv`,
      csv
    );

    chunkNumber++;
  }
};

module.exports = splitCSV;