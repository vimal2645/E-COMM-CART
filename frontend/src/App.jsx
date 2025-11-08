import React, { useState, useEffect } from 'react';
import { getCart, checkout } from './services/api';
import ProductsGrid from './components/ProductsGrid';
import Cart from './components/Cart';
import CheckoutForm from './components/CheckoutForm';
import ReceiptModal from './components/ReceiptModal';
import './App.css';

function App() {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [page, setPage] = useState('shop'); // 'shop' or 'cart'
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const loadCart = async () => {
    const cartData = await getCart();
    setCart(cartData);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleAddCart = () => {
    loadCart();
  };

  const handleRemoveItem = () => {
    loadCart();
  };

  const handleCheckout = async (name, email) => {
    if (cart.items.length === 0) {
      alert('Cart is empty');
      return;
    }
    const result = await checkout(cart.items, cart.total, name, email);
    if (result) {
      setReceipt(result);
      setShowCheckout(false);
      setCart({ items: [], total: 0 });
      setPage('shop');
    }
  };

  const handleCloseReceipt = () => {
    setReceipt(null);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🛒 Vibe Commerce</h1>
        <nav className="nav">
          <button 
            className={page === 'shop' ? 'active' : ''}
            onClick={() => setPage('shop')}
          >
            Shop
          </button>
          <button 
            className={page === 'cart' ? 'active' : ''}
            onClick={() => setPage('cart')}
          >
            Cart ({cart.items.length})
          </button>
        </nav>
      </header>

      <main className="main">
        {page === 'shop' && <ProductsGrid onAddCart={handleAddCart} />}
        {page === 'cart' && (
          <Cart 
            cart={cart} 
            onRemoveItem={handleRemoveItem}
            onCheckout={() => setShowCheckout(true)}
          />
        )}
      </main>

      {showCheckout && (
        <CheckoutForm 
          onSubmit={handleCheckout}
          onCancel={() => setShowCheckout(false)}
        />
      )}

      <ReceiptModal receipt={receipt} onClose={handleCloseReceipt} />
    </div>
  );
}

export default App;
