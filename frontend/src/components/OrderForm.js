import React, { useState } from 'react';

const OrderForm = ({ guests, menuItems, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    guest_id: '',
    order_type: 'restaurant',
    items: [],
  });

  const [selectedItem, setSelectedItem] = useState('');
  const [quantity, setQuantity] = useState(1);

  const handleAddItem = () => {
    if (selectedItem) {
      const item = formData.items.find(i => i.menu_item_id === parseInt(selectedItem));
      if (item) {
        item.quantity += quantity;
      } else {
        formData.items.push({
          menu_item_id: parseInt(selectedItem),
          quantity,
        });
      }
      setFormData({ ...formData });
      setSelectedItem('');
      setQuantity(1);
    }
  };

  const handleRemoveItem = (menuItemId) => {
    setFormData({
      ...formData,
      items: formData.items.filter(i => i.menu_item_id !== menuItemId),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <h3>Create New Order</h3>
      
      <div className="form-group">
        <label>Guest</label>
        <select
          value={formData.guest_id}
          onChange={(e) => setFormData({ ...formData, guest_id: parseInt(e.target.value) })}
          required
          className="form-input"
        >
          <option value="">Select Guest</option>
          {guests.map(guest => (
            <option key={guest.id} value={guest.id}>
              {guest.first_name} {guest.last_name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Order Type</label>
        <select
          value={formData.order_type}
          onChange={(e) => setFormData({ ...formData, order_type: e.target.value })}
          className="form-input"
        >
          <option value="restaurant">Restaurant</option>
          <option value="bar">Bar</option>
          <option value="room-service">Room Service</option>
        </select>
      </div>

      <div className="form-group">
        <label>Add Items</label>
        <div className="add-item-section">
          <select
            value={selectedItem}
            onChange={(e) => setSelectedItem(e.target.value)}
            className="form-input"
          >
            <option value="">Select Menu Item</option>
            {menuItems.map(item => (
              <option key={item.id} value={item.id}>
                {item.name} - ${item.price}
              </option>
            ))}
          </select>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
            className="form-input quantity-input"
          />
          <button type="button" className="btn-secondary" onClick={handleAddItem}>
            Add
          </button>
        </div>
      </div>

      {formData.items.length > 0 && (
        <div className="order-items">
          <h4>Order Items</h4>
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {formData.items.map(orderItem => {
                const menuItem = menuItems.find(m => m.id === orderItem.menu_item_id);
                return (
                  <tr key={orderItem.menu_item_id}>
                    <td>{menuItem?.name}</td>
                    <td>{orderItem.quantity}</td>
                    <td>${menuItem?.price}</td>
                    <td>${(menuItem?.price * orderItem.quantity).toFixed(2)}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-danger"
                        onClick={() => handleRemoveItem(orderItem.menu_item_id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="form-buttons">
        <button type="submit" className="btn-primary">Create Order</button>
        <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
};

export default OrderForm;
