import React, { useState,useEffect } from "react";
import "../mycss/Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const[users,setUsers]=useState([]);
   const navigate=useNavigate()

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
    setLoginData({...loginData, [e.target.name]: e.target.value});
  };

  const sendotp=()=>{
    axios.post('http://127.0.0.1:8000/sendotp/',{email:loginData.email})
  }
  const handleLogin = (e) => {
    e.preventDefault();
     const isUser = users.find((u) => u.email === loginData.email && u.password===loginData.password);
  if(isUser){
        //  alert('login succefully')
         localStorage.setItem("login",JSON.stringify(isUser));
         sendotp()
         alert("otp send")
         navigate('/otpverify')
  }
  else{
    alert('email or password wrong')
  }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />

        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

        <button type="submit">Login</button>

        <p>Don't have an account? <a href="/signup">Sign Up</a></p>
      </form>
    </div>
  );
};

export default Login;
