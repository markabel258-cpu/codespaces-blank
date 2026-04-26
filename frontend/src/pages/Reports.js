import React, { useEffect, useState } from 'react';
import { reportAPI } from '../services/api';
import '../styles/Reports.css';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('sales');
  const [salesData, setSalesData] = useState([]);
  const [inventoryData, setInventoryData] = useState([]);
  const [guestData, setGuestData] = useState([]);
  const [menuData, setMenuData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReportData();
  }, [activeTab]);

  const fetchReportData = async () => {
    setLoading(true);
    setError('');

    try {
      if (activeTab === 'sales') {
        const res = await reportAPI.getSalesReport({});
        setSalesData(res.data);
      } else if (activeTab === 'inventory') {
        const res = await reportAPI.getInventoryReport();
        setInventoryData(res.data);
      } else if (activeTab === 'guests') {
        const res = await reportAPI.getGuestReport();
        setGuestData(res.data);
      } else if (activeTab === 'menu') {
        const res = await reportAPI.getMenuPopularity();
        setMenuData(res.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reports-container">
      <h1>Reports & Analytics</h1>

      <div className="tabs">
        <button 
          className={activeTab === 'sales' ? 'active' : ''} 
          onClick={() => setActiveTab('sales')}
        >
          Sales
        </button>
        <button 
          className={activeTab === 'inventory' ? 'active' : ''} 
          onClick={() => setActiveTab('inventory')}
        >
          Inventory
        </button>
        <button 
          className={activeTab === 'guests' ? 'active' : ''} 
          onClick={() => setActiveTab('guests')}
        >
          Guests
        </button>
        <button 
          className={activeTab === 'menu' ? 'active' : ''} 
          onClick={() => setActiveTab('menu')}
        >
          Menu Popularity
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {loading && <div className="loading">Loading...</div>}

      {activeTab === 'sales' && (
        <div className="report-section">
          <h2>Sales Report</h2>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Total Orders</th>
                <th>Total Revenue</th>
                <th>Average Order Value</th>
              </tr>
            </thead>
            <tbody>
              {salesData.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.date}</td>
                  <td>{row.total_orders}</td>
                  <td>${row.total_revenue?.toFixed(2) || '0.00'}</td>
                  <td>${row.average_order_value?.toFixed(2) || '0.00'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'inventory' && (
        <div className="report-section">
          <h2>Inventory Report</h2>
          <table>
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Reorder Level</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {inventoryData.map((row, idx) => (
                <tr key={idx} className={row.stock_status === 'Low Stock' ? 'low-stock' : ''}>
                  <td>{row.item_name}</td>
                  <td>{row.quantity}</td>
                  <td>{row.unit}</td>
                  <td>{row.reorder_level}</td>
                  <td>{row.stock_status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'guests' && (
        <div className="report-section">
          <h2>Guests Report</h2>
          <table>
            <thead>
              <tr>
                <th>Guest Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Room</th>
                <th>Total Spent</th>
                <th>Check-in</th>
                <th>Check-out</th>
              </tr>
            </thead>
            <tbody>
              {guestData.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.guest_name}</td>
                  <td>{row.email}</td>
                  <td>{row.phone}</td>
                  <td>{row.room_number}</td>
                  <td>${row.total_spent?.toFixed(2) || '0.00'}</td>
                  <td>{row.check_in_date}</td>
                  <td>{row.check_out_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'menu' && (
        <div className="report-section">
          <h2>Menu Popularity Report</h2>
          <table>
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Category</th>
                <th>Times Ordered</th>
                <th>Total Revenue</th>
              </tr>
            </thead>
            <tbody>
              {menuData.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.name}</td>
                  <td>{row.category}</td>
                  <td>{row.times_ordered || 0}</td>
                  <td>${row.total_revenue?.toFixed(2) || '0.00'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Reports;
