import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>Simako Hotel POS</h2>
      </div>
      
      <div className="navbar-links">
        <a href="/dashboard">Dashboard</a>
        <a href="/guests">Guests</a>
        <a href="/orders">Orders</a>
        <a href="/inventory">Inventory</a>
        <a href="/reports">Reports</a>
      </div>

      <div className="navbar-user">
        <span>{user.username}</span>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
