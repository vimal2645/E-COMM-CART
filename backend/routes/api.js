const express = require('express');
const router = express.Router();
const Product = require('../models/product');
const Cart = require('../models/Cart');
const Order = require('../models/Order');

// Mock products data
const mockProducts = [
  { _id: '1', name: 'Wireless Headphones', price: 2999, description: 'High quality sound', image: '🎧', category: 'Electronics' },
  { _id: '2', name: 'USB-C Cable', price: 499, description: '2m cable', image: '🔌', category: 'Accessories' },
  { _id: '3', name: 'Phone Case', price: 799, description: 'Protective case', image: '📱', category: 'Accessories' },
  { _id: '4', name: 'Laptop Stand', price: 1599, description: 'Aluminum stand', image: '💻', category: 'Office' },
  { _id: '5', name: 'Power Bank', price: 1299, description: '20000mAh', image: '🔋', category: 'Electronics' }
];

// GET /api/products - Get all products
router.get('/products', async (req, res) => {
  try {
    res.json(mockProducts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /api/cart - Get cart for session
router.get('/cart', async (req, res) => {
  try {
    const sessionId = req.query.sessionId || 'default-user';
    let cart = await Cart.findOne({ sessionId });
    
    if (!cart) {
      cart = new Cart({ sessionId, items: [], total: 0 });
    }
    
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// POST /api/cart - Add item to cart
router.post('/cart', async (req, res) => {
  try {
    const { productId, quantity, sessionId = 'default-user' } = req.body;
    const product = mockProducts.find(p => p._id === productId);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    let cart = await Cart.findOne({ sessionId });
    
    if (!cart) {
      cart = new Cart({ sessionId, items: [], total: 0 });
    }
    
    // Check if product already in cart
    const existingItem = cart.items.find(item => item.productId === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        name: product.name,
        price: product.price,
        quantity
      });
    }
    
    // Calculate total
    cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    await cart.save();
    
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add to cart' });
  }
});

// DELETE /api/cart/:id - Remove item from cart
router.delete('/cart/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    const sessionId = req.query.sessionId || 'default-user';
    
    let cart = await Cart.findOne({ sessionId });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    cart.items = cart.items.filter(item => item.productId !== productId);
    cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    await cart.save();
    
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove item' });
  }
});

// POST /api/checkout - Create order
router.post('/checkout', async (req, res) => {
  try {
    const { cartItems, total, customerName, customerEmail } = req.body;
    
    if (!customerName || !customerEmail) {
      return res.status(400).json({ error: 'Name and email required' });
    }
    
    const order = new Order({
      cartItems,
      total,
      customerName,
      customerEmail,
      timestamp: new Date()
    });
    
    await order.save();
    
    res.json({
      orderId: order._id,
      total: order.total,
      timestamp: order.timestamp,
      message: 'Order placed successfully'
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to process checkout' });
  }
});

module.exports = router;
