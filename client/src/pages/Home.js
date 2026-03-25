import React, { useEffect, useState } from 'react';
import { getJobs } from '../services/api';
import JobCard from '../components/JobCard';
import { Link } from 'react-router-dom';

const Home = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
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
    <div>
      <h1>Welcome to Job Board</h1>
      <h2>Featured Jobs</h2>
      {jobs.map((job) => (
        <JobCard key={job._id} job={job} />
      ))}
      <Link to="/jobs">View All Jobs</Link>
    </div>
  );
};

export default Home;
