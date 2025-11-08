const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  cartItems: Array,
  total: Number,
  customerName: String,
  customerEmail: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
