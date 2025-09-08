import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const count = cart.reduce((s, c) => s + (Number(c.quantity) || 0), 0);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/">Ecom</Link>
      </div>
      <div className="nav-links">
        {user && <Link to="/">Home</Link>}
        <Link to="/cart">Cart ({count})</Link>
        {user ? (
          <>
            <span className="greeting">Hi, {user.name}</span>
            <button
              className="logout-btn"
              onClick={() => {
                logout();
                navigate("/login", { replace: true });
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
