import { useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/signup", form);
      console.log("signup response", res);
      alert(res.data.message);
    } catch (err) {
      alert("Signup failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="login-page-container">
        <h2 className="text-xl font-bold mb-4">Signup</h2>
        <form onSubmit={handleSubmit} className="login-form-container">
          <input
            type="text"
            placeholder="Name"
            className="border p-2 w-full"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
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
          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Signup
          </button>
        </form>
      </div>
    </>
  );
}
