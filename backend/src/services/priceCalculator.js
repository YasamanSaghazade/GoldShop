const TAX_PERCENT = 9;

const calculatePrice = ({ weight, wage_percent, profit_percent, price_per_gram }) => {
  const weightNum = parseFloat(weight);
  const wagePercent = parseFloat(wage_percent || 0);
  const profitPercent = parseFloat(profit_percent || 0);
  const goldPrice = parseFloat(price_per_gram);

  const base_price = weightNum * goldPrice;
  const wage = base_price * (wagePercent / 100);
  const profit = (base_price + wage) * (profitPercent / 100);
  const subtotal = base_price + wage + profit;
  const tax = subtotal * (TAX_PERCENT / 100);
  const final_price = subtotal + tax;

  return {
    base_price: Math.round(base_price),
    wage: Math.round(wage),
    profit: Math.round(profit),
    subtotal: Math.round(subtotal),
    tax: Math.round(tax),
    final_price: Math.round(final_price),
  };
};

module.exports = { calculatePrice, TAX_PERCENT };