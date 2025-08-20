import React, { useState, useEffect, useCallback } from 'react';
import "./EmployeeDashboard.css";

const EmployeeDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    company: '',
    location: '',
    photo: ''  // keep for compatibility but won't send URL anymore
  });
  const [photoFile, setPhotoFile] = useState(null); // <-- NEW state for file
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [expandedJobs, setExpandedJobs] = useState({}); // Track expanded state per job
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

  // NEW: handle file input change
  const handleFileChange = (e) => {
    setPhotoFile(e.target.files[0]);
  };

  // UPDATED handleSubmit to send FormData with file
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('company', formData.company);
      formDataToSend.append('location', formData.location);
      formDataToSend.append('description', formData.description);

      if (photoFile) {
        formDataToSend.append('photo', photoFile);
      }

      const res = await fetch('http://localhost:5000/api/jobs/post', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          // DO NOT set 'Content-Type' here!
        },
        body: formDataToSend,
      });

      if (!res.ok) throw new Error('Failed to post job');

      const newJob = await res.json();
      setJobs(prev => [...prev, newJob]);

      setFormData({ title: '', description: '', company: '', location: '', photo: '' });
      setPhotoFile(null);
    } catch (err) {
      console.error(err.message);
    }
  };
  const safeJsonParse = async (response) => {
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return await response.json();
  }
  return null;
};
 
const handleDelete = async (jobId) => {
  if (!window.confirm('Are you sure you want to delete this job?')) return;

  try {
    const res = await fetch(`http://localhost:5000/api/jobs/${jobId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
 const data = await safeJsonParse(res);
    if (!res.ok) {
  throw new Error(data?.message || 'Failed to delete job');
    }

    // Remove deleted job from state
    setJobs((prevJobs) => prevJobs.filter((job) => job._id !== jobId));
  } catch (err) {
   alert(`Error deleting job: ${err.message}`);
  }
};



  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('profilePic');
    window.location.href = '/login';
  };

  const toggleReadMore = (id) => {
    setExpandedJobs(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <button
          onClick={() => window.location.href = '/jobs'}
          className="view-jobs-btn"
        >
          View All Jobs
        </button>
        <h2>Your Dashboard</h2>
        {user && (
          <div className="user-info">
           
            <span>Welcome, {user.username}!</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} encType="multipart/form-data" style={{ marginBottom: '20px' }}>
        <input name="title" placeholder="Job Title" value={formData.title} onChange={handleChange} required />
        <input name="company" placeholder="Company" value={formData.company} onChange={handleChange} required />
        <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
        <textarea name="description" placeholder="Job Description" value={formData.description} onChange={handleChange} required />
        
        {/* NEW file input for photo */}
        <input
          type="file"
          accept="image/*"
           name="photo" 
          onChange={handleFileChange}
        />

        <button type="submit">Post Job</button>
      </form>

      <h3>Your Posted Jobs</h3>
      {loading ? (
        <p>Loading...</p>
      ) : jobs.length === 0 ? (
        <p className="no-jobs">No jobs posted yet.</p>
      ) : (
        <div className="job-list">
          {jobs.map(job => {
            const isExpanded = expandedJobs[job._id];
            return (
              <div className="job-card" key={job._id}>
                <div className="job-title">{job.title}</div>
                <div className={`job-description ${isExpanded ? "expanded" : "collapsed"}`}>
                  {job.description}
                </div>
                {!isExpanded && (
                  <button
                    className="read-more-btn"
                    onClick={() => toggleReadMore(job._id)}
                  >
                    Read more
                  </button>
                )}
                {isExpanded && (
                  <button
                    className="read-more-btn"
                    onClick={() => toggleReadMore(job._id)}
                  >
                    Show less
                  </button>
                )}
                <div className="job-meta">{job.company} | {job.location}</div>
                
                <button
    className="delete-job-btn"
    onClick={() => handleDelete(job._id)}
  >
    Delete
  </button>
               
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;
