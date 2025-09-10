import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const colors = [
  "#3b82f6",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
  "#e11d48",
];

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    // Real-time updates
    const q = query(collection(db, "expenses"), where("uid", "==", user.uid));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const expenses = snapshot.docs.map((doc) => doc.data());
      setData(expenses);

      const uniqueCategories = [...new Set(expenses.map((e) => e.category))];
      setCategories(uniqueCategories);
    });

    return () => unsubscribe();
  }, []);

  const months = [...Array(12)].map(
    (_, i) => new Date(0, i).toLocaleString("en", { month: "short" })
  );

  // Calculate monthly totals per category dynamically
  const monthlyTotalsByCategory = categories.map((cat) => {
    const totals = Array(12).fill(0);
    data.forEach(({ date, amount, category }) => {
      if (category === cat && date?.toDate) {
        const month = date.toDate().getMonth();
        totals[month] += amount; // sums dynamically
      }
    });
    return totals;
  });

  const chartData = {
    labels: months,
    datasets: categories.map((cat, index) => ({
      label: cat,
      data: monthlyTotalsByCategory[index],
      backgroundColor: colors[index % colors.length],
    })),
  };

  return (
    <div className="page dashboard">
      <div className="container">
        <h2>Monthly Summary by Category</h2>
        <Bar
          data={chartData}
          options={{
            responsive: true,
            plugins: { legend: { position: "bottom" } },
            scales: { x: { stacked: true }, y: { stacked: true } },
          }}
        />
      </div>
    </div>
  );
};

export default Dashboard;
