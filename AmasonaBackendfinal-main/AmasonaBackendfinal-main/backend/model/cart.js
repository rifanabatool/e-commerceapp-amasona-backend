const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  ProductName: String,
  Description: String,
  Price: Number,
  Image: String,
  quantity: { type: Number, default: 1 }
});

module.exports = mongoose.model("Cart", cartSchema);
