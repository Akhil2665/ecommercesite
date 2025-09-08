import axios from "axios";

const API = axios.create({
  baseURL: "https://ecommercesite-t5oc.onrender.com/api", // backend server
});

const productionAPI = axios.create({
  baseURL: "https://fakestoreapi.com/products", // public API for demonstration or fallback purposes
});

// Attach token if exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export { productionAPI };
export default API;
