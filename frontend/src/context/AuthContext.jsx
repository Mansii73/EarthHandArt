"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [name, setName] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for token/user/name on mount
    const storedToken = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    const storedUser = typeof window !== "undefined" ? localStorage.getItem("user") : null;
    const storedName = typeof window !== "undefined" ? localStorage.getItem("name") : null;
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    if (storedName) {
      setName(storedName);
    }
    setLoading(false);
  }, []);

  const login = (userData, token, userName) => {
    setUser(userData);
    setToken(token);
    setName(userName || (userData && userData.name) || null);
    if (typeof window !== "undefined") {
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token", token);
      localStorage.setItem("name", userName || (userData && userData.name) || "");
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setName(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      localStorage.removeItem("name");
    }
  };

  if (loading) {
    // Prevent hydration mismatch by not rendering children until client-side values are loaded
    return null;
  }
  return (
    <AuthContext.Provider value={{ user, token, name, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
