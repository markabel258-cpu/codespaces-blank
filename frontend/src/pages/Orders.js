import React, { useEffect, useState } from 'react';
import { orderAPI, menuAPI, guestAPI } from '../services/api';
import OrderForm from '../components/OrderForm';
import '../styles/Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [guests, setGuests] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, guestsRes, menuRes] = await Promise.all([
        orderAPI.getAll(),
        guestAPI.getAll(),
        menuAPI.getItems(),
      ]);
      setOrders(ordersRes.data);
      setGuests(guestsRes.data);
      setMenuItems(menuRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrder = async (data) => {
    try {
      await orderAPI.create(data);
      fetchData();
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await orderAPI.updateStatus(orderId, status);
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="orders-container">
      <div className="orders-header">
        <h1>Orders Management</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'New Order'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <OrderForm 
          guests={guests}
          menuItems={menuItems}
          onSubmit={handleCreateOrder}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <h3>Order #{order.id}</h3>
              <span className={`status ${order.status}`}>{order.status}</span>
            </div>
            <p><strong>Guest:</strong> {order.first_name} {order.last_name}</p>
            <p><strong>Amount:</strong> ${order.total_amount?.toFixed(2) || '0.00'}</p>
            <p><strong>Payment:</strong> {order.payment_status}</p>
            <div className="order-actions">
              <select 
                value={order.status}
                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                className="status-select"
              >
                <option value="pending">Pending</option>
                <option value="preparing">Preparing</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
