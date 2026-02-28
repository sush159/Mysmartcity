import React, { useEffect, useState } from 'react';
import { fetchFeedback, updateFeedback } from '../services/api';
import FeedbackCard from '../components/FeedbackCard';

const AdminFeedback = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ status: '', category: '' });

  useEffect(() => {
    fetchFeedback(filters)
      .then(setFeedbackList)
      .catch((err) => setError(err.message));
  }, [filters]);

  const handleResolve = async (id) => {
    try {
      await updateFeedback(id, { status: 'Resolved' });
      // re-fetch using current filters
      fetchFeedback(filters)
        .then(setFeedbackList)
        .catch((err) => setError(err.message));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>All Feedback</h2>
      {error && <p className="error">{error}</p>}
      <div style={{ marginBottom: '16px' }}>
        <label>Status:</label>{' '}
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="Resolved">Resolved</option>
        </select>{' '}
        <label>Category:</label>{' '}
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option value="">All</option>
          <option value="Infrastructure">Infrastructure</option>
          <option value="Service">Service</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div className="card-grid">
        {feedbackList.map((f) => (
          <FeedbackCard
            key={f.id}
            cardData={f}
            isAdmin={true}
            onResolve={handleResolve}
          />
        ))}
      </div>
    </div>
  );
};

export default AdminFeedback;
