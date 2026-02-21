import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isLoggedIn = true; // Replace with real auth check later

  return isLoggedIn ? children : <Navigate to="/" />;
}