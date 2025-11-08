import React, { useState, useEffect } from 'react';
import { fetchProducts, addToCart } from '../services/api';

function ProductsGrid({ onAddCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    };
    loadProducts();
  }, []);

  const handleAddCart = async (productId) => {
    await addToCart(productId, 1);
    onAddCart();
  };

  if (loading) return <p>Loading products...</p>;

  return (
    <div className="products-grid">
      <h2>Our Products</h2>
      <div className="grid">
        {products.map(product => (
          <div key={product._id} className="product-card">
            <div className="product-image">{product.image}</div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p className="price">₹{product.price}</p>
            <button 
              className="btn-add"
              onClick={() => handleAddCart(product._id)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsGrid;
