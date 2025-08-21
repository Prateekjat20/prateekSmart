import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Agar user logged in nahi hai, to use login page par bhej do
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Agar route sirf admin ke liye hai aur user admin nahi hai
  if (adminOnly && !user.isAdmin) {
    // Use homepage par bhej do
    return <Navigate to="/" replace />;
  }

  // Agar sab theek hai, to page ko dikhao
  return children;
};

export default ProtectedRoute;
