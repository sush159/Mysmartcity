import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import ProtectedRoute from './components/ProtectedRoute';

// layouts
import AdminLayout from './layouts/AdminLayout';
import UserLayout from './layouts/UserLayout';

// pages
import AuthPage from './pages/AuthPage';
import UsersPage from './pages/UsersPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminFeedback from './pages/AdminFeedback';
import UserDashboard from './pages/UserDashboard';

// helper
function parseToken(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

// component used for redirect logic; accepts current user object
const DefaultRoute = ({ user }) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  return <Navigate to="/user/dashboard" replace />;
};

function App() {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    if (token) {
      return parseToken(token);
    }
    return null;
  });

  const handleLogin = (token) => {
    localStorage.setItem('token', token);
    const data = parseToken(token);
    setUser(data);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };


  return (
    <Router>
      <Routes>
        <Route path="/login" element={<AuthPage onLogin={handleLogin} />} />
        <Route path="/register" element={<AuthPage onLogin={handleLogin} />} />

        {/* protected admin routes */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout user={user} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={<DefaultRoute user={user} />} // redirect /admin to dashboard
          />
          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />
          <Route
            path="feedback"
            element={<AdminFeedback />}
          />
          <Route
            path="users"
            element={<UsersPage />}
          />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>

        {/* protected user routes */}
        <Route
          path="/user/*"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserLayout user={user} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={<DefaultRoute user={user} />}
          />
          <Route
            path="dashboard"
            element={<UserDashboard />}
          />
          <Route
            path="feedback"
            element={<UserDashboard />}
          />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>

        {/* catch-all */}
        <Route path="/*" element={<DefaultRoute user={user} />} />
      </Routes>
    </Router>
  );
}

export default App;
