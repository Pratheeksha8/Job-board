
import React, { useState, useEffect, useCallback } from 'react';
import "./EmployeeDashboard.css";

const EmployeeDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    company: '',
    location: ''
  });
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');

  const fetchMyJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/jobs/user', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error('Failed to fetch jobs', err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchMyJobs();

    // Fetch user data
    const fetchUser = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/users/me', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const data = await res.json();
          console.log("Fetched user:", data);
        setUser(data);
      } catch (err) {
        console.error('Failed to fetch user', err);
      }
    };

    fetchUser();
  }, [fetchMyJobs, token]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/jobs/post', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (!res.ok) throw new Error('Failed to post job');

      const newJob = await res.json();
      setJobs(prev => [...prev, newJob]);
      setFormData({ title: '', description: '', company: '', location: '' });
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Employee Dashboard</h2>
        {user && (
          <div className="user-info">
            {user.profilePic && (
              <img
                src={user.profilePic}
                alt="Profile"
                className="profile-pic"
              />
            )}
            <span>Welcome, {user.username}!</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input name="title" placeholder="Job Title" value={formData.title} onChange={handleChange} required />
        <input name="company" placeholder="Company" value={formData.company} onChange={handleChange} required />
        <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
        <textarea name="description" placeholder="Job Description" value={formData.description} onChange={handleChange} required />
        <button type="submit">Post Job</button>
      </form>

      <h3>Your Posted Jobs</h3>
      {loading ? (
        <p>Loading...</p>
      ) : jobs.length === 0 ? (
        <p className="no-jobs">No jobs posted yet.</p>
      ) : (
        <div className="job-list">
          {jobs.map(job => (
            <div className="job-card" key={job._id}>
              <div className="job-title">{job.title}</div>
              <div className="job-description">{job.description}</div>
              <div className="job-meta">{job.company} | {job.location}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;
