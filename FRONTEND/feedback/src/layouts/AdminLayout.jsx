import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import UserCard from '../components/UserCard';

const AdminLayout = ({ user, onLogout }) => {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">Smart Feedback System</div>
        <UserCard user={user} />
        <nav className="menu">
          <ul>
            <li>
              <NavLink to="/admin/dashboard" className={({isActive})=>isActive?'active':''}>
                <span className="icon">🏠</span> Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/feedback" className={({isActive})=>isActive?'active':''}>
                <span className="icon">📝</span> Feedback
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/users" className={({isActive})=>isActive?'active':''}>
                <span className="icon">👥</span> Users
              </NavLink>
            </li>
          </ul>
        </nav>
        <button className="logout" onClick={onLogout}>Logout</button>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
