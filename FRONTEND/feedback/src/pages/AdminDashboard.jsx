import React, { useEffect, useState } from 'react';
import { fetchAdminStats } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAdminStats()
      .then(setStats)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {error && <p className="error">{error}</p>}
      {stats ? (
        <div className="dashboard-cards">
          <div className="dashboard-card card-purple1">
            Total users:<br />
            <strong>{stats.totalUsers}</strong>
          </div>
          <div className="dashboard-card card-purple2">
            Total feedback:<br />
            <strong>{stats.totalFeedback}</strong>
          </div>
          <div className="dashboard-card card-purple3">
            Pending feedback<br />
            <strong>{stats.pendingFeedback}</strong>
          </div>
          <div className="dashboard-card card-purple4">
            Average rating:<br />
            <strong>{typeof stats.averageRating === 'number' ? stats.averageRating.toFixed(2) : stats.averageRating || 'N/A'}</strong>
          </div>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default AdminDashboard;
