import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import ItemsPage from "./pages/ItemsPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignUpPage";
import CartPage from "./pages/CartPage";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<ItemsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </>
  );
}
