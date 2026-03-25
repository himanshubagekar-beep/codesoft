import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getJob, applyJob } from '../services/api';

const JobDetail = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [resume, setResume] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch job details
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await getJob(id);
        setJob(res.data);
      } catch (error) {
        console.error('Error fetching job:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  // Apply for job
  const handleApply = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      setMessage('Please login as candidate to apply.');
      return;
    }

    if (!resume) {
      setMessage('Please enter your resume URL.');
      return;
    }

    try {
      const res = await applyJob(id, { resume }, token);
      setMessage(res.data.message);
      setResume('');
    } catch (error) {
      console.error('Error applying for job:', error);
      setMessage('Error applying for job.');
    }
  };

  if (loading) return <div>Loading job details...</div>;

  if (!job) return <div>Job not found.</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{job.title}</h1>
      <h3>{job.company} - {job.location}</h3>
      <p>{job.description}</p>
      <p><strong>Salary:</strong> {job.salary}</p>

      <hr />

      <h3>Apply for this job</h3>

      <input
        type="text"
        placeholder="Enter Resume URL"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
        style={{ padding: "8px", width: "300px", marginRight: "10px" }}
      />

      <button onClick={handleApply} style={{ padding: "8px 15px" }}>
        Apply
      </button>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
};

export default JobDetail;
