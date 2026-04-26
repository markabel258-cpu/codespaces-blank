import React from 'react';
import '../styles/Components.css';

const DashboardCard = ({ title, value, color }) => {
  return (
    <div className={`dashboard-card card-${color}`}>
      <h3>{title}</h3>
      <p className="card-value">{value}</p>
    </div>
  );
};

export default DashboardCard;
