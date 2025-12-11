// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token   = localStorage.getItem("adminToken");
  const location = useLocation();

  if (!token) {
    // If no JWT, send to /signin and tell it where we came from
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // Otherwise, allow access:
  return children;
}
