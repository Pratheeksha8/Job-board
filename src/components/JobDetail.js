// JobDetails.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./JobDetail.css";
const backendURL = "http://localhost:5000";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);

  const [showApplyForm, setShowApplyForm] = useState(false);
  const [applicant, setApplicant] = useState({ name: "", email: "", resume: null });
  const token = localStorage.getItem("token"); // not used here but kept

  useEffect(() => {
    fetch(`${backendURL}/api/jobs/${id}`)
      .then((res) => res.json())
      .then((data) => setJob(data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setApplicant(prev => ({ ...prev, resume: files[0] }));
    } else {
      setApplicant(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!applicant.name || !applicant.email) {
      alert('Please fill all fields.');
      return;
    }

    const message = `${applicant.name} with email ${applicant.email} has applied for the job "${job.title}". Please contact them to request their resume.`;

    const formData = new FormData();
    formData.append('name', applicant.name);
    formData.append('email', applicant.email);
    formData.append('message', message);

    try {
      const res = await fetch('https://formspree.io/f/meozvezz', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      const data = await res.json();
      if (res.ok) {
        alert('Application sent successfully!');
        setShowApplyForm(false);
        setApplicant({ name: '', email: '', resume: null });
      } else {
        alert(data.error || 'Failed to send application.');
      }
    } catch (err) {
      console.error('Apply error:', err);
      alert('Error sending application.');
    }
  };

  if (!job) return <div className="jd-loading">Loading...</div>;

  return (
    <div className="jd-root">
      <article className="jd-card" aria-labelledby="jd-title">
        <header>
          <h1 id="jd-title" className="jd-title">{job.title}</h1>
          <p className="jd-company"> 🏢 {job.company}</p>
          <p className="jd-location">📍 {job.location}</p>
          <p className="jd-postedby"><strong>Posted By:</strong> {job.createdBy?.username || 'Unknown'}</p>
          {job.photo && (
            <img
              src={`${backendURL}${job.photo}`}
              alt="Job Pic"
              style={{ width: '100%', maxWidth: '600px', height: 'auto', borderRadius: '8px', display: 'block', margin: '20px auto' }}
            />
          )}
        </header>

        <section className="jd-description" aria-label="Job description">
          {job.description}
        </section>

        <p className="jd-meta">
          <strong>Posted on:</strong> {new Date(job.createdAt).toLocaleDateString()}
        </p>

        <div className="jd-button-group">
          <button
            className="jd-apply"
            onClick={() => setShowApplyForm(true)}
          >
            Apply Now
          </button>
          <button className="jd-back" onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>
      </article>

      {/* Apply Modal */}
      {showApplyForm && (
        <div className="apply-modal" style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
        }}>
          <form onSubmit={handleSubmit} style={{
            background: '#fff', padding: '20px', borderRadius: '8px', width: '90%', maxWidth: '500px'
          }}>
            <h2>Apply for {job.title}</h2>
            <input
              name="name"
              value={applicant.name}
              onChange={handleChange}
              placeholder="Your name"
              required
              style={{ width: '100%', padding: '8px', marginBottom: '8px' }}
            />
            <input
              type="email"
              name="email"
              value={applicant.email}
              onChange={handleChange}
              placeholder="Your email"
              required
              style={{ width: '100%', padding: '8px', marginBottom: '8px' }}
            />
            {/* Removed required on resume input and kept it optional */}
            <input
              type="file"
              name="resume"
              accept=".pdf,.doc,.docx"
              onChange={handleChange}
              style={{ marginBottom: '12px' }}
            />
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button type="button" onClick={() => setShowApplyForm(false)} style={{ padding: '8px 12px' }}>Cancel</button>
              <button type="submit" style={{ padding: '8px 12px' }}>Submit Application</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default JobDetails;
