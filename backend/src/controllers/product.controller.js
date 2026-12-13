const { Op } = require('sequelize');
const Product = require('../models/Product');
const Category = require('../models/Category');

const createProduct = async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      category_id,
      weight,
      karat,
      wage_percent,
      profit_percent,
      stock,
      images,
    } = req.body;

    if (!name || !slug || !category_id || !weight) {
      return res.status(400).json({ message: 'name, slug, category_id, weight are required' });
    }

    const product = await Product.create({
      name,
      slug,
      description,
      category_id,
      weight,
      karat,
      wage_percent,
      profit_percent,
      stock,
      images,
    });

    res.status(201).json({ message: 'Product created', product });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message,
      details: error.errors ? error.errors.map(e => e.message) : null,
    });
  }
};

const getProducts = async (req, res) => {
  try {
    const { category, search, sort, no_wage } = req.query;

    const where = {};
    if (category) {
      where.category_id = category;
    }

    if (search) {
      where.name = { [Op.like]: `%${search}%` };
    }

    if (no_wage === 'true') {
      where.wage_percent = 0;
    }

    let order = [['createdAt', 'DESC']];
    if (sort === 'weight_asc') order = [['weight', 'ASC']];
    if (sort === 'weight_desc') order = [['weight', 'DESC']];
    if (sort === 'oldest') order = [['createdAt', 'ASC']];

    const products = await Product.findAll({
      where,
      include: [{ model: Category, attributes: ['id', 'name', 'slug'] }],
      order,
    });

    res.json({ products });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{ model: Category, attributes: ['id', 'name', 'slug'] }],
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ product });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await product.update(req.body);

    res.json({ message: 'Product updated', product });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await product.destroy();

    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};