import React from 'react';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register both bar and line chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function ChartDashboard({ expenses }) {
  const monthly = Array(12).fill(0);

  expenses.forEach(exp => {
    const m = exp.createdAt?.toDate().getMonth();
    if (m !== undefined) {
      monthly[m] += exp.amount;
    }
  });

  const labels = [
    'Jan','Feb','Mar','Apr','May','Jun',
    'Jul','Aug','Sep','Oct','Nov','Dec'
  ];

  // Bar chart data
  const barData = {
    labels,
    datasets: [
      {
        label: 'Monthly Spend',
        data: monthly,
        backgroundColor: 'rgba(59,130,246,0.6)',
      },
    ],
  };

  // Line chart data
  const lineData = {
    labels,
    datasets: [
      {
        label: 'Spending Trend',
        data: monthly,
        borderColor: 'rgba(255,99,132,1)',
        backgroundColor: 'rgba(255,99,132,0.2)',
        fill: true,
        tension: 0.3, // smooth curves
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: { display: true, text: 'Monthly Analysis' },
    },
  };

  return (
    <div>
      <div className="chart-container">
        <h3>Monthly Summary by Category (Bar Chart)</h3>
        <Bar data={barData} options={options} />
      </div>

      <div className="chart-container">
        <h3>Spending Trend (Line Chart)</h3>
        <Line data={lineData} options={options} />
      </div>
    </div>
  );
}
