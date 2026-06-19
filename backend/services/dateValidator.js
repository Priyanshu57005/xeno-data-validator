const dayjs = require("dayjs");
const customParseFormat = require("dayjs/plugin/customParseFormat");

dayjs.extend(customParseFormat);

const validateDate = (date) => {
  return (
    dayjs(date, "DD-MM-YYYY", true).isValid() ||
    dayjs(date, "YYYY-MM-DD", true).isValid()
  );
};

module.exports = validateDate;