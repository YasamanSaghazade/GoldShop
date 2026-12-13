const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Product = require('../models/Product');
const User = require('../models/User');
const { getLiveGoldPrice } = require('../services/goldPrice.service');
const { calculatePrice } = require('../services/priceCalculator');

const createOrder = async (req, res) => {
  try {
    const { items, full_name, phone, address } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    if (!full_name || !phone || !address) {
      return res.status(400).json({ message: 'full_name, phone, address are required' });
    }

    const orderItems = [];
    let total_amount = 0;

    for (const item of items) {
      const product = await Product.findByPk(item.id);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.id} not found` });
      }

      const pricePerGram = await getLiveGoldPrice(product.karat);

      const calc = calculatePrice({
        weight: product.weight,
        wage_percent: product.wage_percent,
        profit_percent: product.profit_percent,
        price_per_gram: pricePerGram,
      });

      const unit_price = calc.final_price;
      const total_price = unit_price * item.quantity;

      orderItems.push({
        product_id: product.id,
        product_name: product.name,
        quantity: item.quantity,
        unit_price,
        total_price,
      });

      total_amount += total_price;
    }

    const order = await Order.create({
      user_id: req.user.id,
      full_name,
      phone,
      address,
      total_amount,
      status: 'pending',
    });

    await OrderItem.bulkCreate(
      orderItems.map(item => ({ ...item, order_id: order.id }))
    );

    res.status(201).json({
      message: 'Order created',
      order: { ...order.toJSON(), items: orderItems },
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { user_id: req.user.id },
      include: [{ model: OrderItem }],
      order: [['createdAt', 'DESC']],
    });

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [{ model: OrderItem }],
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({ order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: OrderItem },
        { model: User, attributes: ['id', 'full_name', 'phone'] },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    await order.update({ status });

    res.json({ message: 'Order updated', order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};