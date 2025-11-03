import React from 'react';
import '../styles/navbar.css';


export default function Navbar(){
  return (
    <header className="navbar">
      <div className="navbar-logo">
        <div className="logo-box">TT</div>
        <h1>Task Tracker</h1>
      </div>
      <div className="text-sm text-gray-600">React · Node · MySQL</div>
    </header>
  );
}
