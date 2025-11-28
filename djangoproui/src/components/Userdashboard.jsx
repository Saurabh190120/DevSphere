import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
const Userdashboard = () => {
    const udata=JSON.parse(localStorage.getItem("login"))
    const navigate=useNavigate();
    // console.log(udata)
    const logout=()=>{
        localStorage.removeItem("udata");
        alert("logout successfully");
        navigate("/")
    }
    if(udata){
         return (
    <>
    <h1>Welcome, {udata.name} </h1>
    <p>Email:{udata.email}</p>
    <button onClick={logout}>Logout</button>
    </>
    
  )
    }
    else if(udata==null){
     return(
        <>
        <h1>sorry login again you are logout</h1>
        <button><Link to="/login">Login</Link></button>
        </>
     )   
    }
 
}

export default Userdashboard