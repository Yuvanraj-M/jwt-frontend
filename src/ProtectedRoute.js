import React from "react";
import { Navigate } from "react-router-dom";
import { getToken, getUserRole } from "./utils/auth";
 // helper functions

function ProtectedRoute({ children, adminOnly = false }) {
  const token = getToken();
  const role = getUserRole();

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (adminOnly && role !== "ROLE_ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default ProtectedRoute;
