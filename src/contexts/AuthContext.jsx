import React, { createContext, useState, useEffect } from "react";

// Create context
export const AuthLoginContext = createContext();

// Provider component
const AuthContext = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in (from localStorage) - ONLY ONCE
  useEffect(() => {
    const storedUser = localStorage.getItem("leadTrackerUser");
    "Checking localStorage on mount:", storedUser;

    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        "Found stored user:", userData;
        setUser(userData);
        setIsLoggedIn(true);
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("leadTrackerUser");
      }
    }
    setLoading(false);
  }, []); // Empty dependency array - runs ONLY ONCE

  // Login function
  const login = (userData) => {
    "Login function called with:", userData;

    // Update state
    setUser(userData);
    setIsLoggedIn(true);

    // Save to localStorage
    localStorage.setItem("leadTrackerUser", JSON.stringify(userData));

    "Login completed - isLoggedIn:", true, "user:", userData;
  };

  // Logout function
  const logout = () => {
    ("Logout function called");
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem("leadTrackerUser");
    ("Logout completed");
  };

  // Show nothing while checking localStorage
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "18px",
          color: "#3b82f6",
        }}
      >
        Loading...
      </div>
    );
  }

  return (
    <AuthLoginContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        user,
        setUser,
        login,
        logout,
      }}
    >
      {children}
    </AuthLoginContext.Provider>
  );
};

export default AuthContext;
