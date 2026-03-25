import React, { useEffect, useState } from 'react';
import { getJobs } from '../services/api';
import JobCard from '../components/JobCard';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');

  // Fetch all jobs on page load
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async (searchParams = {}) => {
    try {
      const res = await getJobs(searchParams);
      setJobs(res.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

 const handleSearch = (e) => {
  e.preventDefault();
  console.log("BUTTON CLICKED", keyword, location); // 👈 ADD THIS
  fetchJobs({ keyword, location });
};

  return (
    <div>
      <h1>Job Listings</h1>

      <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Keyword"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ marginRight: '10px' }}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ marginRight: '10px' }}
        />
        <button type="submit">Search</button>
      </form>

      {jobs.length === 0 ? (
        <p>No jobs found</p>
      ) : (
        jobs.map((job) => <JobCard key={job._id} job={job} />)
      )}
    </div>
  );
};

export default JobList;

