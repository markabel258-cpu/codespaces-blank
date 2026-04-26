import React, { useEffect, useState } from 'react';
import { reportAPI } from '../services/api';
import DashboardCard from '../components/DashboardCard';
import SalesChart from '../components/SalesChart';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await reportAPI.getDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <DashboardCard
          title="Today's Revenue"
          value={stats?.today_revenue || 0}
          color="green"
        />
        <DashboardCard
          title="Active Guests"
          value={stats?.total_guests || 0}
          color="blue"
        />
        <DashboardCard
          title="Pending Orders"
          value={stats?.pending_orders || 0}
          color="orange"
        />
        <DashboardCard
          title="Low Stock Items"
          value={stats?.low_stock_items || 0}
          color="red"
        />
      </div>

      <div className="charts-section">
        <SalesChart />
      </div>
    </div>
  );
};

export default Dashboard;
