// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const Order = require('../model/order');

// Get all orders
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find();
    res.send(orders);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

// Place new order
router.post('/orders', async (req, res) => {
  try {
    const { product, customerName, address } = req.body;

    const newOrder = new Order({
      product,
      customerName,
      address
    });

    await newOrder.save();
    res.send({ message: 'Order placed successfully' });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

module.exports = router;
