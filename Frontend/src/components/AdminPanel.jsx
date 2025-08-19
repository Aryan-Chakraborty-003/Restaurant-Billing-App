import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';

const AdminPanel = () => {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', price: '' });
  const [editStates, setEditStates] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/items');
      setItems(res.data);
    } catch (error) {
      console.error('Failed to fetch items:', error);
    }
  };

  const handleAddItem = async () => {
    try {
      await axios.post('http://localhost:8080/api/items', newItem);
      setNewItem({ name: '', price: '' });
      fetchItems();
    } catch (error) {
      console.error('Add failed:', error);
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/items/${id}`);
      fetchItems();
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  const handleUpdateItem = async (id) => {
    try {
      const { name, price } = editStates[id] || {};
      await axios.put(`http://localhost:8080/api/items/${id}`, { name, price });
      fetchItems();
      setEditStates(prev => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  return (
    <div className="admin-panel-container">
      <h2>Admin Panel</h2>

      <div className="add-item-form">
        <input
          type="text"
          placeholder="Item name"
          value={newItem.name}
          onChange={e => setNewItem({ ...newItem, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={newItem.price}
          onChange={e => setNewItem({ ...newItem, price: parseFloat(e.target.value) })}
        />
        <button onClick={handleAddItem}>Add</button>
      </div>

      <table className="items-table">
        <thead>
          <tr>
            <th>Name</th><th>Price</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => {
            const { name = item.name, price = item.price } = editStates[item.id] || {};
            return (
              <tr key={item.id}>
                <td>
                  <input
                    value={name}
                    onChange={e =>
                      setEditStates(prev => ({
                        ...prev,
                        [item.id]: { ...prev[item.id], name: e.target.value }
                      }))
                    }
                  />
                </td>
                <td>
                  <input
                    type="number"
                    value={price}
                    onChange={e =>
                      setEditStates(prev => ({
                        ...prev,
                        [item.id]: { ...prev[item.id], price: parseFloat(e.target.value) }
                      }))
                    }
                  />
                </td>
                <td>
                  <button className="update" onClick={() => handleUpdateItem(item.id)}>Update</button>
                  <button className="delete" onClick={() => handleDeleteItem(item.id)}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="footer">
        <button onClick={() => navigate('/')}>← Back to Billing</button>
      </div>
    </div>
  );
};

export default AdminPanel;
