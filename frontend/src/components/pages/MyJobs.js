import React, { useEffect, useState } from "react";
import axios from "axios";

function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const token = localStorage.getItem("token");

  // Fetch recruiter jobs
  const fetchJobs = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/jobs/my/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Delete Job
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/jobs/${id}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchJobs();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Posted Jobs</h2>

      {jobs.map((job) => (
        <div
          key={job.id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginBottom: "10px",
          }}
        >
          <h3>{job.title}</h3>
          <p>{job.description}</p>
          <p>Salary: {job.salary_range}</p>

          <button>Edit</button>
          <button onClick={() => handleDelete(job.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default MyJobs;