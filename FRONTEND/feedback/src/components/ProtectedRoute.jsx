import React from 'react';
import { Navigate } from 'react-router-dom';

function parseToken(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

/**
 * allowedRoles: array of roles that can access this route
 * if missing, any authenticated user may access
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  const user = parseToken(token);
  if (!user) {
    localStorage.removeItem('token');
    return <Navigate to="/login" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // redirect to appropriate dashboard for their role
    const redirect = user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard';
    return <Navigate to={redirect} replace />;
  }
  return children;
};

export default ProtectedRoute;
