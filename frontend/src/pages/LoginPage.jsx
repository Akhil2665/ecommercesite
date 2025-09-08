import { useState } from "react";
import API from "../api";

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

import "../styles.css";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      console.log("login response", res);
      if (res.data.user) {
        await login(res.data.user, res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("token", res.data.token);
        navigate("/", { replace: true });
      }
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="login-page-container">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <form onSubmit={handleSubmit} className="login-form-container">
          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 w-full"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Login
          </button>
        </form>
      </div>
    </>
  );
}
