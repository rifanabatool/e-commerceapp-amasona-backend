// model/order.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  product: {
    type: Object, // or use Schema.Types.ObjectId and populate if needed
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  orderDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);
