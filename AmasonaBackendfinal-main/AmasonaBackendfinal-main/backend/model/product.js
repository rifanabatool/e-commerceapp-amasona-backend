const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  ProductName: String,
  Description: String,
  Price: Number,
  Image: String
});

module.exports = mongoose.model("Product", productSchema);
