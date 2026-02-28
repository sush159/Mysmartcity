import React, { useEffect, useState } from 'react';
import { fetchUsers } from '../services/api';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      {error && <p className="error">{error}</p>}
      <div className="card-grid">
        {users.map((u) => (
          <div key={u.id} className="feedback-card">
            <div className="title">{u.name}</div>
            <div className="description">{u.email}</div>
            <div className="location">Role: {u.role}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersPage;
