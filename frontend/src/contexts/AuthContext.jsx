import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../lib/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      const token = localStorage.getItem('accessToken');
      
      // If no token at all, skip the API call
      if (!token) {
        setUser(null);
        setIsLoading(false);
        return;
      }
      
      const { data } = await api.get("/auth/current-user");
      setUser(data.data);
    } catch (error) {
      setUser(null);
      // Clear bad tokens silently
      if (error.response?.status === 401) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    setUser(data.data.user);
    return data;
  };

  const register = async (userData) => {
    const { data } = await api.post("/auth/register", userData);
    return data;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
  };

  const forgotPassword = async (email) => {
    const { data } = await api.post("/auth/forgot-password", { email });
    return data;
  };

  const resetPassword = async (resetToken, newPassword) => {
    const { data } = await api.post(`/auth/reset-password/${resetToken}`, { newPassword });
    return data;
  };

  const changePassword = async (oldPassword, newPassword) => {
    const { data } = await api.post("/auth/change-password", { oldPassword, newPassword });
    return data;
  };

  const resendEmailVerification = async () => {
    const { data } = await api.post("/auth/resend-email-verification");
    return data;
  };

  return (
    <AuthContext.Provider value={{
      user, isLoading, login, register, logout, checkAuth,
      forgotPassword, resetPassword, changePassword, resendEmailVerification,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);