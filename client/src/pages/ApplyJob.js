import React, { useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const ApplyJob = () => {
  const location = useLocation();
  const jobIdFromState = location.state?.jobId || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    resume: null,
    jobId: jobIdFromState
  });

  const handleChange = (e) => {
    if (e.target.name === 'resume') {
      setForm({ ...form, resume: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('name', form.name);
    data.append('email', form.email);
    data.append('jobId', form.jobId);
    data.append('resume', form.resume);

    try {
      await axios.post('http://localhost:5000/api/applications', data);
      alert("Applied Successfully ✅");
    } catch (err) {
      console.log(err);
      alert("Error ❌");
    }
  };

  return (
    <div>
      <h2>Apply Job</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} /><br /><br />
        <input name="email" placeholder="Email" onChange={handleChange} /><br /><br />

        {/* Hidden jobId */}
        <input type="hidden" value={form.jobId} name="jobId" />

        <input type="file" name="resume" onChange={handleChange} /><br /><br />

        <button type="submit">Apply</button>
      </form>
    </div>
  );
};

export default ApplyJob;