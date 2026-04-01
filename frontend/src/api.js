import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    Authorization: `Token ${localStorage.getItem("token")}`,
  },
});

export const getRecruiterJobs = () => API.get("/jobs/");
export const createJob = (jobData) => API.post("/jobs/", jobData);
export const updateJob = (id, jobData) => API.put(`/jobs/${id}/`, jobData);
export const deleteJob = (id) => API.delete(`/jobs/${id}/`);