import React from "react";
import "./Home.css";
import { useNavigate } from 'react-router-dom';
import Listing from './Listing';  // Make sure path is correct!

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="head">
        <button className="register-btn" onClick={() => navigate('/register')}>
          Register / Login
        </button>
        <header><h2>JOB-BOARD</h2></header>
      </div>

      <div className="h-container">
        <b><h1>Welcome to the Job Board</h1></b>
        <p>Find your dream job or post one for free.</p>
      </div>

      <div className="box">
        <h2>🫵 Now you can,</h2>
      </div>

      <div className="lst">
        <div className="marquee">
          <h3>🔥Post a Job Today</h3>
          <h3>🎯Find Your Dream Job</h3>
          <h3>🚨Start Hiring</h3>
          <h3>🔥Post a Job Today</h3>
          <h3>🎯Find Your Dream Job</h3>
          <h3>🚨Start Hiring</h3>
          <h3>🔥Post a Job Today</h3>
          <h3>🎯Find Your Dream Job</h3>
          <h3>🚨Start Hiring</h3>
        </div>
      </div>

      {/* Add featured jobs here */}
      <Listing />
    </div>
  );
}

export default Home;
