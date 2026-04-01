import React, { useEffect, useState } from "react";
import axios from "axios";
import "./RecruiterDashboard.css";

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    company_name: "",
    location: "",
    job_type: "",
    description: "",
    responsibilities: "",
    benefits: "",
    skills: "",
    experience: "",
    salary_range: ""
  });

  const token = localStorage.getItem("token");

  // Fetch recruiter jobs
  const fetchJobs = async () => {
    if (!token) return;
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/jobs/my/",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setJobs(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch jobs. Please login again.");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      company_name: "",
      location: "",
      job_type: "",
      description: "",
      responsibilities: "",
      benefits: "",
      skills: "",
      experience: "",
      salary_range: ""
    });
    setEditId(null);
  };

  // Validate required fields
  const validateForm = () => {
    const required = ["title", "description", "skills", "salary_range"];
    for (let field of required) {
      if (!formData[field] || formData[field].toString().trim() === "") {
        alert(`${field} is required`);
        return false;
      }
    }
    return true;
  };

  // CREATE JOB
  const handleCreate = async () => {
    if (!token) { alert("Login required!"); return; }
    if (!validateForm()) return;
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/jobs/create/",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Job Created");
      fetchJobs();
      resetForm();
    } catch (error) {
      console.error(error.response?.data);
      alert(error.response?.data?.detail || "Error creating job");
    }
  };

  // UPDATE JOB
  const handleUpdate = async () => {
    if (!token) { alert("Login required!"); return; }
    if (!validateForm()) return;
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/jobs/${editId}/`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Job Updated");
      fetchJobs();
      resetForm();
    } catch (error) {
      console.error(error.response?.data);
      alert(error.response?.data?.detail || "Error updating job");
    }
  };

  // DELETE JOB
  const handleDelete = async (id) => {
    if (!token) { alert("Login required!"); return; }
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/jobs/${id}/`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchJobs();
    } catch (error) {
      console.error(error.response?.data);
      alert(error.response?.data?.detail || "Error deleting job");
    }
  };

  const handleEdit = (job) => {
    setFormData({ ...job, experience: job.experience || "" });
    setEditId(job.id);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-box">
        <h2>Recruiter Dashboard</h2>

        <div className="job-form">
          <input name="title" placeholder="Job Title" value={formData.title} onChange={handleChange}/>
          <input name="company_name" placeholder="Company Name" value={formData.company_name} onChange={handleChange}/>
          <input name="location" placeholder="Location" value={formData.location} onChange={handleChange}/>
          <select name="job_type" value={formData.job_type} onChange={handleChange}>
            <option value="">Job Type</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Remote">Remote</option>
          </select>
          <textarea name="responsibilities" placeholder="Responsibilities" value={formData.responsibilities} onChange={handleChange}/>
          <textarea name="benefits" placeholder="Benefits" value={formData.benefits} onChange={handleChange}/>
          <input name="skills" placeholder="Skills" value={formData.skills} onChange={handleChange}/>
          <input type="number" name="experience" placeholder="Experience" value={formData.experience} onChange={handleChange}/>
          <input name="salary_range" placeholder="Salary Range" value={formData.salary_range} onChange={handleChange}/>
          <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange}/>

          {editId ? (
            <button className="update-btn" onClick={handleUpdate}>Update Job</button>
          ) : (
            <button className="create-btn" onClick={handleCreate}>Create Job</button>
          )}
        </div>

        <h3>My Jobs</h3>
        <div className="jobs-list">
          {jobs.map(job => (
            <div className="job-card" key={job.id}>
              <h4>{job.title}</h4>
              <p><b>{job.company_name}</b> - {job.location}</p>
              <p>{job.description}</p>
              <p><b>Type:</b> {job.job_type}</p>
              <p><b>Skills:</b> {job.skills}</p>
              <p><b>Experience:</b> {job.experience} yrs</p>
              <p><b>Salary:</b> {job.salary_range}</p>
              <div className="job-buttons">
                <button className="edit-btn" onClick={() => handleEdit(job)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(job.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RecruiterDashboard;