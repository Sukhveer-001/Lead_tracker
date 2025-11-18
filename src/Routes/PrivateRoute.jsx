import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthLoginContext } from "../contexts/AuthContext";

const PrivateRoute = ({ children }) => {
  const { isLoggedIn } = useContext(AuthLoginContext);

  "PrivateRoute - isLoggedIn:", isLoggedIn;

  // If not logged in, redirect to login page
  if (!isLoggedIn) {
    ("Not logged in, redirecting to /login");
    return <Navigate to="/login" replace />;
  }

  ("User is logged in, rendering protected component");
  // If logged in, render the protected component
  return children;
};

export default PrivateRoute;
