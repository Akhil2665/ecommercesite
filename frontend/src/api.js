import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend server
});

const Production_API = axios.create({
  baseURL: "https://fakestoreapi.com/products", // production server
});

// Attach token if exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export { Production_API };
export default API;
