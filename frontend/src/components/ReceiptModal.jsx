import React from 'react';

function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="btn-close" onClick={onClose}>×</button>
        <h2>✓ Order Confirmed!</h2>
        <div className="receipt">
          <p><strong>Order ID:</strong> {receipt.orderId}</p>
          <p><strong>Total Amount:</strong> ₹{receipt.total}</p>
          <p><strong>Date & Time:</strong> {new Date(receipt.timestamp).toLocaleString('en-IN')}</p>
          <p className="message">{receipt.message}</p>
        </div>
        <button className="btn-continue" onClick={onClose}>Continue Shopping</button>
      </div>
    </div>
  );
}

export default ReceiptModal;
