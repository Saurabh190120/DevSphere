import React, { useState } from "react";
import "../mycss/Signup.css";
 import { useNavigate } from "react-router-dom";
 import axios from "axios";
const Adminadd = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: ""
  });
   const navigate=useNavigate();
  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
 axios
      .post("http://127.0.0.1:8000/",formData) // API
      .then((response) => {
          alert('data added succefully')
            navigate('/admin')
      })
      .catch((err) => {
        console.error("Error fetching data", err);
      });
  
  };

  return (
    <div className="signup-container">
      <form className="signup-box" onSubmit={handleSubmit}>
        <h2>Account created by Admin</h2>

        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />

        <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />

        <input type="number" name="mobile" placeholder="Mobile Number" onChange={handleChange} required />

        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

        <button type="submit">Sign Up</button>

       
      </form>
    </div>
  );
};

export default Adminadd;
