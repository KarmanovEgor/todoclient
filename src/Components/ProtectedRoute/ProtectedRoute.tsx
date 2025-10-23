import React from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactElement;
  loggedIn: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, loggedIn }) => {
  if (!loggedIn) {
    return <Navigate to="/signin" replace />;
  }

  return children;
};

export default ProtectedRoute;