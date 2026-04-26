import React, { useState } from 'react';

const InventoryForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    item_name: '',
    quantity: '',
    unit: '',
    reorder_level: '',
    supplier_name: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      item_name: '',
      quantity: '',
      unit: '',
      reorder_level: '',
      supplier_name: '',
    });
  };

  return (
    <form className="inventory-form" onSubmit={handleSubmit}>
      <h3>Add Inventory Item</h3>
      <div className="form-group">
        <label>Item Name</label>
        <input
          type="text"
          name="item_name"
          value={formData.item_name}
          onChange={handleChange}
          required
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Quantity</label>
        <input
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Unit</label>
        <input
          type="text"
          name="unit"
          value={formData.unit}
          onChange={handleChange}
          placeholder="e.g., kg, liter, box"
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Reorder Level</label>
        <input
          type="number"
          name="reorder_level"
          value={formData.reorder_level}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Supplier Name</label>
        <input
          type="text"
          name="supplier_name"
          value={formData.supplier_name}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <div className="form-buttons">
        <button type="submit" className="btn-primary">Add Item</button>
        <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
};

export default InventoryForm;
