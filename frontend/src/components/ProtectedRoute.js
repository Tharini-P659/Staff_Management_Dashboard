import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { user } = useContext(AuthContext);

  // If not logged in
  if (!user) {
    return <Navigate to="/" />;
  }

  // Admin-only routes
  if (role === "admin" && user.role !== "admin") {
    return <Navigate to="/" />;
  }

  // Staff-only routes (any non-admin)
  if (role === "staff" && user.role === "admin") {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default ProtectedRoute;