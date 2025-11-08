import { Navigate } from "react-router-dom";
import React from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Kamu harus login dulu!");
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
