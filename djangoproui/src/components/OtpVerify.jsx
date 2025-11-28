import React, { useState } from "react";
import axios from "axios";
import "../mycss/OtpVerify.css";
import { useNavigate } from "react-router-dom";
const OtpVerify = () => {
  const navigate=useNavigate()
  const [otp, setOtp] = useState("");
    const [msg, setMsg] = useState("");
  const udata=JSON.parse(localStorage.getItem("login"));
  const email=udata.email
  // console.log(email)
   const verifyOtp = async () => {

  try {
      const res = await axios.post("http://127.0.0.1:8000/verifyotp/", {
        email,
        otp,
      });

      if (res.status === 200 && res.data.message === "verify") {
        navigate("/userdashboard");
      } else {
        setMsg(res.data.error || "Invalid OTP");
      }
    } catch (e) {
      setMsg("Server error");
    }
  };
  

  return (
    <>
      <div className="otp-container">
      <div className="otp-box">
        <h2 className="otp-title">OTP Verification</h2>

        <p className="otp-email">OTP sent to: <strong>{email}</strong></p>

        <input
          type="text"
          className="otp-input"
          value={otp}
          onChange={e => setOtp(e.target.value)}
          placeholder="Enter OTP"
        />

        <button className="otp-btn" onClick={verifyOtp}>
          Verify OTP
        </button>

        <p className="otp-msg">{msg}</p>
      </div>
    </div>
    </>
  );
};

export default OtpVerify;
