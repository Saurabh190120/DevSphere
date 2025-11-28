import React, { useState ,useEffect} from "react";
import "../mycss/Signup.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Signup = () => {
  const navigate=useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: ""
  });
  const[users,setUsers]=useState();


   useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/") // API
      .then((response) => {
        setUsers(response.data);
     
      })
      .catch((err) => {
        console.error("Error fetching data", err);
        
      });
  }, []);






  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
     const isUser = users.find((u) => u.email === formData.email);

  if (isUser) {
    alert("Email already exists. Please use another email.");
  } else {
    alert("Signup successfully!")
    axios.post("http://127.0.0.1:8000/", formData)
      .then(() => {
        navigate('/login');
      })
      .catch((err) => console.error(err));
  }

  };

  return (
    <div className="signup-container">
      <form className="signup-box" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />

        <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />

        <input type="number" name="mobile" placeholder="Mobile Number" onChange={handleChange} required />

        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

        <button type="submit">Sign Up</button>

        <p>Already have an account? <a href="/login">Login</a></p>
      </form>
    </div>
  );
};

export default Signup;
