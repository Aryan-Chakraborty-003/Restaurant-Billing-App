import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './PrintableBill.css';

const PrintableBill = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { customerName, billNumber, date, totalAmount, items } = location.state || {};

  if (!location.state) {
    return <div className="bill-container">No bill data found.</div>;
  }

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalQty = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="bill-container">
      <div className="bill-header">
        <h2>🍽 Restaurant Billing System</h2>
        <div className="bill-details">
          <p><strong>Bill No:</strong> {billNumber}</p>
          <p><strong>Date:</strong> {date}</p>
          <p><strong>Customer:</strong> {customerName}</p>
        </div>
      </div>

      <table className="bill-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it, i) => (
            <tr key={i}>
              <td>{it.itemName}</td>
              <td>{it.quantity}</td>
              <td>₹{it.price}</td>
              <td>₹{(it.quantity * it.price).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="bill-summary">
        <p><strong>Subtotal:</strong> ₹{subtotal.toFixed(2)}</p>
        <p><strong>Total Items:</strong> {totalQty}</p>
        <h3><strong>Grand Total:</strong> ₹{totalAmount.toFixed(2)}</h3>
      </div>

      <div className="bill-buttons no-print">
        <button onClick={() => window.print()}>🖨 Print</button>
        <button onClick={() => navigate('/')}>← Back to Billing</button>
      </div>
    </div>
  );
};

export default PrintableBill;
