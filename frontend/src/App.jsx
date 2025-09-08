import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ItemsPage from "./pages/ItemsPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignUpPage";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const [authToken, setAuthToken] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    setAuthToken(token);
  }, [token]);

  console.log("App token", token);
  return (
    <>
      <main className="container">
        <Routes>
          <Route
            path="/login"
            element={!authToken ? <LoginPage /> : <Navigate to="/" />}
          />
          <Route
            path="/signup"
            element={!authToken ? <SignupPage /> : <Navigate to="/" />}
          />
          <Route
            path="/"
            element={!authToken ? <Navigate to="/login" /> : <ItemsPage />}
          />
          <Route
            path="/cart"
            element={!authToken ? <Navigate to="/login" /> : <CartPage />}
          />
        </Routes>
      </main>
    </>
  );
}
