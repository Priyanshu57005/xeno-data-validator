const countryRules = {
  India: 10,
  Singapore: 8,
  USA: 10,
};

const validatePhone = (country, phone) => {
  const requiredLength = countryRules[country];

  if (!requiredLength) {
    return false;
  }

  return phone.toString().length === requiredLength;
};

module.exports = validatePhone;