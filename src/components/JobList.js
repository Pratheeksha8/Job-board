import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './JobList.css'; // Added for styling

const JobList = () => {
  const [jobs, setJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/jobs/get');
        const data = await res.json();
        setJobs(data);
      } catch (err) {
        console.error('Failed to fetch jobs', err);
      }
    };
    fetchJobs();
  }, []);
const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div className="job-list-page">
      {/* Professional Heading & Tagline */}
      <div className="job-list-header">
        <h1 className="job-list-title">Job List</h1>
        <p className="job-list-tagline">Find all jobs here...</p>
         <input
          type="text"
          placeholder="Search by job title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="searchInput"
        />
      </div>

       {filteredJobs.length === 0 ? (
        <p className="no-jobs">No jobs found.</p>
      ) : (
        <div className="job-list">
          {filteredJobs.map(job => (
            <div
              key={job._id}
              className="job-card"
              onClick={() => navigate(`/jobs/${job._id}`)}
              style={{ cursor: 'pointer' }}
            >
              <h3>{job.title}</h3>
              <p>{job.company} - {job.location}</p>
              <p>
                <strong>Posted By:</strong> {job.createdBy?.username || 'Unknown'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JobList;
