const express = require('express');
const router = express.Router();
const Product = require('../model/product');

// Add product
router.post('/add', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.send({ message: 'Product added successfully' });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

// View products
router.get('/view', async (req, res) => {
  try {
    const products = await Product.find();
    res.send(products);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

// Update product
router.put('/update/:id', async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.send({ message: 'Product updated successfully' });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

// Delete product
router.delete('/delete/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.send({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
});

module.exports = router;
