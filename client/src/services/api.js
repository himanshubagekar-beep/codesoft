import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// JOBS
export const getJobs = (params) => API.get("/jobs", { params });
export const getJob = (id) => API.get(`/jobs/${id}`);
export const createJob = (data) => API.post("/jobs", data);

// AUTH
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

// APPLY JOB
export const applyJob = (data) => API.post("/applications", data);