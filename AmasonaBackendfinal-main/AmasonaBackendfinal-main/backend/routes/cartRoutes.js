const express = require('express');
const router = express.Router();
const Cart = require('../model/cart');

// Add to cart
router.post('/cart/add', async (req, res) => {
  try {
    const item = new Cart(req.body);
    await item.save();
    res.send({ message: 'Item added to cart successfully' });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

// View cart
router.get('/cart', async (req, res) => {
  try {
    const items = await Cart.find();
    res.send(items);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

// Remove from cart
router.delete('/cart/delete/:id', async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.send({ message: 'Item removed from cart successfully' });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

module.exports = router;
