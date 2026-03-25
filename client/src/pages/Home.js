import React, { useEffect, useState } from 'react';
import { getJobs } from '../services/api';
import JobCard from '../components/JobCard';
import { Link } from 'react-router-dom';
import '../App.css';   // CSS Import

const Home = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();   // call function when page loads
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await getJobs();
      setJobs(res.data.slice(0, 5)); // show 5 featured jobs
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  return (
    <div className="container">

      <h1 className="main-title">Welcome to Job Board</h1>

      <h2 className="section-title">Featured Jobs</h2>

      <div className="job-list">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>

      <Link to="/jobs" className="view-all-btn">
        View All Jobs
      </Link>

    </div>
  );
};

export default Home;