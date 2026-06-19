const validModes = [
  "UPI",
  "Card",
  "Cash",
  "Wallet",
  "NetBanking",
];

const validatePayment = (mode) => {
  return validModes.includes(mode);
};

module.exports = validatePayment;