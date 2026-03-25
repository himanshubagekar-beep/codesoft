import React from "react";
import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>{job.location}</p>

      <button
        onClick={() => {
          alert("Button Clicked ✅"); // 👈 TEST
          navigate("/apply", { state: { jobId: job._id } });
        }}
      >
        Apply
      </button>
    </div>
  );
};

export default JobCard;