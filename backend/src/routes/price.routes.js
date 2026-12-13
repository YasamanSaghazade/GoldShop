const express = require('express');
const router = express.Router();
const {
  getGoldPrices,
  updateGoldPrice,
  calculateProductPrice,
} = require('../controllers/price.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const adminMiddleware = require('../middlewares/admin.middleware');

router.get('/', getGoldPrices);
router.post('/', authMiddleware, adminMiddleware, updateGoldPrice);
router.get('/calculate/:id', calculateProductPrice);

module.exports = router;