import React, { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const saveToLocalStorage = (userData, token) => {
    localStorage.setItem("sahaay_user", JSON.stringify(userData));
    localStorage.setItem("sahaay_token", token);
    // Firebase auth will handle authorization automatically
  };

  const loadFromLocalStorage = () => {
    try {
      const storedUser = localStorage.getItem("sahaay_user");
      const storedToken = localStorage.getItem("sahaay_token");
      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
        // Firebase auth will handle authorization automatically
      }
    } catch (error) {
      console.error("Error loading from localStorage:", error);
      localStorage.clear();
    }
    setLoading(false);
  };

  useEffect(() => {
    loadFromLocalStorage();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);

      // Validate input
      if (!email || !password) {
        toast.error("Please fill in all fields");
        return false;
      }

      if (!email.includes("@")) {
        toast.error("Please enter a valid email address");
        return false;
      }

      // Firebase authentication will be implemented here
      // For now using mock authentication until Firebase setup

      // Mock authentication for development
      const mockUser = {
        id: Date.now(),
        name: email
          .split("@")[0]
          .replace(/[._]/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase()),
        email: email,
        phone: "+1 (555) 123-4567",
        isActive: true,
      };

      const mockToken = `mock-token-${Date.now()}`;

      saveToLocalStorage(mockUser, mockToken);
      setUser(mockUser);
      toast.success(`Welcome back, ${mockUser.name}!`);
      return true;
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Login failed. Please try again.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async ({ name, email, password, phone }) => {
    try {
      setLoading(true);

      // Validate input
      if (!name || !email || !password) {
        toast.error("Please fill in all required fields");
        return false;
      }

      if (!email.includes("@")) {
        toast.error("Please enter a valid email address");
        return false;
      }

      if (password.length < 6) {
        toast.error("Password must be at least 6 characters long");
        return false;
      }

      // Firebase authentication will be implemented here
      // For now using mock registration until Firebase setup

      // Mock registration for development
      const mockUser = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone || "+1 (555) 123-4567",
        isActive: true,
        createdAt: new Date(),
      };

      const mockToken = `mock-token-${Date.now()}`;

      saveToLocalStorage(mockUser, mockToken);
      setUser(mockUser);
      toast.success(`Welcome to Sahaay, ${mockUser.name}!`);
      return true;
    } catch (err) {
      console.error("Registration error:", err);
      toast.error("Registration failed. Please try again.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem("sahaay_user");
      localStorage.removeItem("sahaay_token");
      // Firebase auth will handle authorization automatically
      setUser(null);
      toast.info("Logged out successfully");
    } catch (error) {
      console.error("Logout error:", error);
      // Force logout even if there's an error
      setUser(null);
    }
  };

  const updateUser = (userData) => {
    try {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem("sahaay_user", JSON.stringify(updatedUser));
      toast.success("Profile updated successfully!");
      return true;
    } catch (error) {
      console.error("Update user error:", error);
      toast.error("Failed to update profile");
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
