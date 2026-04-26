import React, { useEffect, useState } from 'react';
import { inventoryAPI } from '../services/api';
import InventoryForm from '../components/InventoryForm';
import '../styles/Inventory.css';

const Inventory = () => {
  const [items, setItems] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showLowStock, setShowLowStock] = useState(false);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const [itemsRes, lowStockRes] = await Promise.all([
        inventoryAPI.getAll(),
        inventoryAPI.getLowStock(),
      ]);
      setItems(itemsRes.data);
      setLowStockItems(lowStockRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async (data) => {
    try {
      await inventoryAPI.create(data);
      fetchInventory();
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateItem = async (id, data) => {
    try {
      await inventoryAPI.update(id, data);
      fetchInventory();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteItem = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await inventoryAPI.delete(id);
        fetchInventory();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="inventory-container">
      <div className="inventory-header">
        <h1>Inventory Management</h1>
        <div className="header-buttons">
          <button className="btn-warning" onClick={() => setShowLowStock(!showLowStock)}>
            {showLowStock ? 'Show All' : `Low Stock (${lowStockItems.length})`}
          </button>
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : 'Add Item'}
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && <InventoryForm onSubmit={handleAddItem} onCancel={() => setShowForm(false)} />}

      <div className="inventory-table">
        <table>
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Quantity</th>
              <th>Unit</th>
              <th>Reorder Level</th>
              <th>Supplier</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {(showLowStock ? lowStockItems : items).map((item) => (
              <tr key={item.id} className={item.quantity <= item.reorder_level ? 'low-stock' : ''}>
                <td>{item.item_name}</td>
                <td>{item.quantity}</td>
                <td>{item.unit}</td>
                <td>{item.reorder_level}</td>
                <td>{item.supplier_name}</td>
                <td>
                  <button className="btn-danger" onClick={() => handleDeleteItem(item.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
