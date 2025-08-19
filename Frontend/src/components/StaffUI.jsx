import React, { useEffect, useState } from 'react';
import axios from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';
import './StaffUI.css'; 

const StaffUI = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [discount, setDiscount] = useState(0);
  const [searchResults, setSearchResults] = useState([]);

  const navigate = useNavigate();

  // Fetch all items
  useEffect(() => {
    axios.get('/items')
      .then(res => setItems(res.data))
      .catch(err => console.error('Error fetching items', err));
  }, []);

  // Handle search suggestions
  useEffect(() => {
    if (searchTerm.length > 0) {
      axios.get(`/items/search?q=${searchTerm}`)
        .then(res => setSearchResults(res.data))
        .catch(err => console.error(err));
    } else {
      setSearchResults([]);
    }
  }, [searchTerm]);

  // Add item to bill
  const addItemToBill = (item, quantity) => {
    if (!quantity || quantity < 1) return;

    const existing = selectedItems.find(i => i.itemName === item.name);
    if (existing) {
      setSelectedItems(prev =>
        prev.map(i =>
          i.itemName === item.name
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      );
    } else {
      setSelectedItems(prev => [
        ...prev,
        { itemName: item.name, quantity, price: item.price }
      ]);
    }
    setSearchTerm('');
    setSearchResults([]);
  };

  // Remove item from bill
  const removeItemFromBill = (itemName) => {
    setSelectedItems(prev => prev.filter(item => item.itemName !== itemName));
  };

  // Generate bill
  const handleGenerateBill = () => {
    if (!customerName || selectedItems.length === 0) {
      alert('Please enter customer name and add at least one item.');
      return;
    }

    const payload = {
      customerName,
      items: selectedItems.map(item => ({
        itemName: item.itemName,
        quantity: item.quantity
      })),
      discountPercentage: discount
    };

    axios.post('/orders', payload)
      .then(res => {
        alert('Bill generated!');
        navigate('/bill', { state: { ...res.data, items: selectedItems } });
      })
      .catch(err => {
        console.error(err);
        alert('Error generating bill');
      });
  };

  return (
    <div className="staff-container">
      <h2>Billing System</h2>

      <div className="form-group">
        <label>Customer Name:</label>
        <input
          type="text"
          value={customerName}
          onChange={e => setCustomerName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Search Item:</label>
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <ul className="suggestion-list">
          {searchResults.map(item => (
            <li key={item.id}>
              {item.name} - ₹{item.price}
              <input
                type="number"
                placeholder="Qty"
                min="1"
                onChange={e => item.tempQty = parseInt(e.target.value)}
              />
              <button onClick={() => addItemToBill(item, item.tempQty || 1)}>Add</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="selected-section">
        <h4>Selected Items</h4>
        <table className="selected-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Qty</th>
              <th>Price (Each)</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {selectedItems.map((item, index) => (
              <tr key={index}>
                <td>{item.itemName}</td>
                <td>{item.quantity}</td>
                <td>₹{item.price}</td>
                <td>₹{item.quantity * item.price}</td>
                <td>
                  <button className="remove-btn" onClick={() => removeItemFromBill(item.itemName)}>❌ Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="form-group">
        <label>Discount (%):</label>
        <input
          type="number"
          value={discount}
          onChange={e => setDiscount(Number(e.target.value))}
        />
      </div>

      <button className="generate-btn" onClick={handleGenerateBill}>🧾 Generate Bill</button>
    </div>
  );
};

export default StaffUI;
