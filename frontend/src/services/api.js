import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';
const SESSION_ID = 'default-user';

const apiClient = axios.create({
  baseURL: API_BASE_URL
});

export const fetchProducts = async () => {
  try {
    const response = await apiClient.get('/products');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const getCart = async () => {
  try {
    const response = await apiClient.get(`/cart?sessionId=${SESSION_ID}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching cart:', error);
    return { items: [], total: 0 };
  }
};

export const addToCart = async (productId, quantity) => {
  try {
    const response = await apiClient.post('/cart', {
      productId,
      quantity,
      sessionId: SESSION_ID
    });
    return response.data;
  } catch (error) {
    console.error('Error adding to cart:', error);
    return null;
  }
};

export const removeFromCart = async (productId) => {
  try {
    const response = await apiClient.delete(`/cart/${productId}?sessionId=${SESSION_ID}`);
    return response.data;
  } catch (error) {
    console.error('Error removing from cart:', error);
    return null;
  }
};

export const checkout = async (cartItems, total, name, email) => {
  try {
    const response = await apiClient.post('/checkout', {
      cartItems,
      total,
      customerName: name,
      customerEmail: email
    });
    return response.data;
  } catch (error) {
    console.error('Error during checkout:', error);
    return null;
  }
};
