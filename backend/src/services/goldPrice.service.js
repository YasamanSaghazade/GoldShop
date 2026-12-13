const getLiveGoldPrice = async (karat = 18) => {
  const mockPrices = {
    18: 3500000,
    21: 4100000,
    24: 4700000,
  };

  return mockPrices[karat] || mockPrices[18];
};

module.exports = { getLiveGoldPrice };