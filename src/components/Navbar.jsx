import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import '../index.css';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    auth.signOut();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-title"> 💰Expense Tracker</div>
      <div className="navbar-links">
        <Link to="/home">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/history">History</Link>
       <button className="logout-button" onClick={handleLogout}>Logout</button>
          
          
      </div>
    </nav>
  );
};

export default Navbar;
