import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getJob, applyJob } from '../services/api';

const JobDetail = () => {
  const { id } = useParams(); // get job ID from URL
  const [job, setJob] = useState(null);
  const [resume, setResume] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const res = await getJob(id);
      setJob(res.data);
    } catch (error) {
      console.error('Error fetching job:', error);
    }
  };

  const handleApply = async () => {
    const token = localStorage.getItem('token'); // candidate token
    if (!token) {
      alert('Please login as candidate to apply');
      return;
    }

    try {
      const res = await applyJob(id, { resume }, token);
      setMessage(res.data.message);
      setResume('');
    } catch (error) {
      console.error('Error applying for job:', error);
      setMessage('Error applying for job');
    }
  };

  if (!job) return <div>Loading...</div>;

  return (
    <div>
      <h1>{job.title}</h1>
      <h3>{job.company} - {job.location}</h3>
      <p>{job.description}</p>
      <p>Salary: {job.salary}</p>

      <h4>Apply for this job</h4>
      <input
        type="text"
        placeholder="Resume URL"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />
      <button onClick={handleApply}>Apply</button>

      {message && <p>{message}</p>}
    </div>
  );
};

export default JobDetail;
