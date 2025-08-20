import React, { useState, useEffect } from 'react';
import "./CandidateDashboard.css";

const CandidateDashboard = () => {
  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/users/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.error('Failed to fetch user', err);
      }
    };

    fetchUser();
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location.href = '/login';
  };

  return (
    <div className="candidate-dashboard-container">
      <div className="candidate-dashboard-header">
        <h2>Candidate Dashboard</h2>
        {user && (
          <div className="candidate-user-info">
             <i className="fa-solid fa-user user-icon"></i>
            <span>Welcome, {user.username}!</span>
            <button onClick={handleLogout} className="candidate-logout-btn">Logout</button>
          </div>
        )}
      </div>

      <div className="profile-summary">
        <h3>Your Profile</h3>
        <p><strong>Username:</strong> {user?.username || '-'}</p>
        <p><strong>Email:</strong> {user?.email || '-'}</p>
        <p><strong>Role:</strong> {user?.role || '-'}</p>
      </div>

      <p className="welcome-message">
        Welcome to your dashboard! Here’s what you can do next:
      </p>
      <ul className="candidate-tips">
        <li>Browse available jobs on the Job List page.</li>
        <li>Explore the latest job openings and find roles that interest you.</li>
        <li>Visit the Job List page regularly to see new opportunities.</li>
      </ul>

      <button 
        className="candidate-go-jobs-btn" 
        onClick={() => window.location.href = '/jobs'}
      >
        Go to Job List
      </button>

      <blockquote className="motivational-quote">
        "Your dream job is just a few clicks away!"
      </blockquote>
    </div>
  );
};

export default CandidateDashboard;
