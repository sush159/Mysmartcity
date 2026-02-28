import React from 'react';

/**
 * Displays a small user card with avatar, name and role badge.
 * Expects a `user` object with at least `{ name, role }`.
 */
const UserCard = ({ user }) => {
  if (!user) return null;
  const initial = user.name ? user.name[0].toUpperCase() : '?';
  return (
    <div className="user-card">
      <div className="avatar">{initial}</div>
      <div className="info">
        <div className="name">{user.name}</div>
        <div className="role-badge">{user.role}</div>
      </div>
    </div>
  );
};

export default UserCard;
