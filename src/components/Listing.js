import React, { useState, useEffect } from 'react';

function Listing() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/jobs/get');
        const data = await res.json();
        setJobs(data.slice(0, 7));  // limit to 7 jobs
      } catch (error) {
        console.error('Failed to fetch jobs', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) return <p>Loading featured jobs...</p>;
  if (jobs.length === 0) return <p>No featured jobs available.</p>;

  return (
    <div className="lstng">
      <h4>Featured Jobs</h4>
      <ul>
        {jobs.map((job) => (
          <li key={job._id}>
            {job.title} at {job.company}, {job.location}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Listing;
