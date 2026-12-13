const GoldPrice = require('../models/GoldPrice');
const Product = require('../models/Product');
const { getLiveGoldPrice } = require('../services/goldPrice.service');
const { calculatePrice, TAX_PERCENT } = require('../services/priceCalculator');

const getGoldPrices = async (req, res) => {
  try {
    const prices = await GoldPrice.findAll({ order: [['karat', 'ASC']] });
    res.json({ prices });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateGoldPrice = async (req, res) => {
  try {
    const { karat, price_per_gram } = req.body;

    if (!karat || !price_per_gram) {
      return res.status(400).json({ message: 'karat and price_per_gram are required' });
    }

    const [price, created] = await GoldPrice.upsert({
      karat,
      price_per_gram,
    });

    res.json({
      message: created ? 'Gold price created' : 'Gold price updated',
      price,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const calculateProductPrice = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const pricePerGram = await getLiveGoldPrice(product.karat);

    const result = calculatePrice({
      weight: product.weight,
      wage_percent: product.wage_percent,
      profit_percent: product.profit_percent,
      price_per_gram: pricePerGram,
    });

    res.json({
      product: {
        id: product.id,
        name: product.name,
        weight: product.weight,
        karat: product.karat,
        wage_percent: product.wage_percent,
        profit_percent: product.profit_percent,
      },
      price_per_gram: pricePerGram,
      tax_percent: TAX_PERCENT,
      ...result,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
module.exports = { getGoldPrices, updateGoldPrice, calculateProductPrice };