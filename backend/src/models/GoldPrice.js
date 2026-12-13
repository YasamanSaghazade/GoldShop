const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const GoldPrice = sequelize.define('GoldPrice', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  karat: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
  },
  price_per_gram: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
  },
});

module.exports = GoldPrice;
