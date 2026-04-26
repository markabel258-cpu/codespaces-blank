import React, { useEffect, useState } from 'react';
import { reportAPI } from '../services/api';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const SalesChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSalesData();
  }, []);

  const fetchSalesData = async () => {
    try {
      const response = await reportAPI.getSalesReport({});
      
      const labels = response.data.map(d => d.date).reverse();
      const data = response.data.map(d => parseFloat(d.total_revenue || 0)).reverse();

      setChartData({
        labels,
        datasets: [
          {
            label: 'Revenue',
            data,
            borderColor: '#2ecc71',
            backgroundColor: 'rgba(46, 204, 113, 0.1)',
            tension: 0.4,
          },
        ],
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading chart...</div>;
  if (!chartData) return <div>No data available</div>;

  return (
    <div className="chart-container">
      <h3>Sales Trend</h3>
      <Line data={chartData} options={{ responsive: true }} />
    </div>
  );
};

export default SalesChart;
