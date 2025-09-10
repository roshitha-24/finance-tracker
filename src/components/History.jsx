import React, { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

const History = () => {
  const [history, setHistory] = useState([]);
  const auth = getAuth();

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(
      collection(db, "expenses"),
      where("uid", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const rawData = snapshot.docs.map(doc => doc.data());

      // Group by category + month
      const grouped = {};
      rawData.forEach(({ date, category, amount, description }) => {
        if (!date?.toDate) return;
        const dt = date.toDate();
        const monthKey = `${dt.getMonth()}-${dt.getFullYear()}`; // e.g., "7-2025" for August 2025
        const key = `${category}-${monthKey}`;

        if (!grouped[key]) {
          grouped[key] = {
            category,
            month: dt.toLocaleString("en", { month: "long", year: "numeric" }), // display month name
            amount: 0,
            description: "",
          };
        }

        grouped[key].amount += amount;
        grouped[key].description = description || grouped[key].description;
      });

      setHistory(Object.values(grouped));
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="page-history">
      <div className="container">
        <h2>Expense History (Grouped by Category & Month)</h2>
        {history.length === 0 ? (
          <p>No expenses added yet.</p>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Category</th>
                <th>Total Amount (₹)</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {history.map((entry, index) => (
                <tr key={index}>
                  <td>{entry.month}</td>
                  <td>{entry.category}</td>
                  <td>{entry.amount}</td>
                  <td>{entry.description || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default History;
