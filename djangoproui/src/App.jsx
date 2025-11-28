import React from 'react'
import {BrowserRouter as Router ,Routes,Route}  from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import Login from './components/Login'
import Signup from './components/Signup'
import Admin from './admincomponents/Admin'
import Adminadd from './admincomponents/Adminadd'
import Userdashboard from './components/Userdashboard'
import OtpVerify from './components/OtpVerify'
const App = () => {
  return (
   <Router>
    <Navbar/>
    <Routes>
      <Route path='' element={<Home/>}></Route>
      <Route path='/signup' element={<Signup/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/admin' element={<Admin/>}></Route>
      <Route path='/adminadd'element={<Adminadd/>}></Route>
      <Route path='/userdashboard' element={<Userdashboard/>}></Route>
       <Route path="/otpverify" element={<OtpVerify />} />
    </Routes>
    <Footer/>
   </Router>
  )
}

export default App