import React, { createContext, useContext, useState } from "react";
import API from "../api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null
  );

  // login: store token/user and merge local cart -> server cart
  const login = async (userData, jwt) => {
    setToken(jwt);
    setUser(userData);
    localStorage.setItem("token", jwt);
    localStorage.setItem("user", JSON.stringify(userData));

    // Merge local cart into server cart
    try {
      const localCart = JSON.parse(localStorage.getItem("cart")) || [];
      if (localCart.length) {
        for (const c of localCart) {
          // c: { itemId, quantity }
          await API.post("/cart/add", {
            itemId: c.itemId,
            quantity: c.quantity,
          });
        }
      }
      // fetch server cart (enriched) and sync to localStorage
      const res = await API.get("/cart");
      const serverItems = (res.data.items || []).map((i) => ({
        itemId: i.itemId,
        quantity: i.quantity,
        item: i.item,
      }));
      localStorage.setItem("cart", JSON.stringify(serverItems));
    } catch (err) {
      console.error("Cart merge/sync failed", err?.response?.data || err);
    }
  };

  // logout: remove auth but keep cart in localStorage (persist while logged out)
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
