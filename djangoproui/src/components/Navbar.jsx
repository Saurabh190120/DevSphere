import React from "react";
import "../mycss/Navbar.css";
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">EduLearn</h2>
      <input type="checkbox" id="toggle-menu" />
      <label htmlFor="toggle-menu" className="menu-icon">☰</label>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/userdashboard">Courses</Link></li>
        <li><Link to="/">About</Link></li>
        <li><button className="login-btn"><Link to='/login'>Login</Link></button></li>
      </ul>
    </nav>
  );
};

export default Navbar;   
