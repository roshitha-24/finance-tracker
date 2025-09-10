import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import categories from "./Categories";
import "../index.css";

const Home = () => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) {
      setError("⚠️ Please login to continue");
      return;
    }

    if (!amount || !category) {
      setError("Fill all fields");
      return;
    }

    try {
      // 1️⃣ Save expense in Firestore
      await addDoc(collection(db, "expenses"), {
        uid: auth.currentUser.uid,
        amount: Number(amount),
        category,
        description,
        date: serverTimestamp(),
      });

      // 2️⃣ Clear form fields immediately
      setAmount("");
      setCategory("");
      setDescription("");
      setError("");
    } catch (err) {
      console.error("Error adding expense: ", err);
      setError("Something went wrong. Try again!");
    }
  };

  return (
    <div className="page-home">
      <div className="container">
        <h2>Add Expense</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>{cat}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit">Add Expense</button>
        </form>
      </div>
    </div>
  );
};

export default Home;
