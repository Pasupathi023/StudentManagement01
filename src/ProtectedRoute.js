// ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const loggedInUser = localStorage.getItem("loggedInUser");

  // If no user is logged in, redirect to login page
  if (!loggedInUser) {
    return <Navigate to="/login" replace />;
  }

  // If user is logged in, render the protected component
  return children;
}

export default ProtectedRoute;