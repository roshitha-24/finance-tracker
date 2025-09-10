// Expenses.js
import React, { useState } from 'react';
import { categories } from './categories';
import { db } from './firebase'; // adjust the path as per your project
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import './index.css'; // CSS is in index.css

const Expenses = ({ user }) => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [note, setNote] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to submit expenses.');
      return;
    }

    try {
      await addDoc(collection(db, 'expenses'), {
        userId: user.uid,
        amount: parseFloat(amount),
        category,
        note,
        timestamp: serverTimestamp(),
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear()
      });
      alert('Expense added successfully!');
      navigate('/dashboard');
    } catch (err) {
      console.error('Error adding expense:', err);
    }
  };

  return (
    <div className="expenses-container">
      <h2>Add New Expense</h2>
      <form onSubmit={handleSubmit} className="expenses-form">
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          required
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>{cat}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
};

export default Expenses;
