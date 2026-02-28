import React, { useEffect, useState } from 'react';
import { fetchFeedback, createFeedback } from '../services/api';
import FeedbackCard from '../components/FeedbackCard';

const UserDashboard = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [error, setError] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Infrastructure');
  const [location, setLocation] = useState('');
  const [rating, setRating] = useState(1);

  const load = () => {
    fetchFeedback()
      .then(setFeedbackList)
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createFeedback(title, description, category, location, rating);
      setTitle('');
      setDescription('');
      setRating(1);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Your Feedback</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
        <div className="input-group">
          <label>Title:</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="input-group">
          <label>Description:</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="input-group">
          <label>Category:</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Infrastructure">Infrastructure</option>
            <option value="Service">Service</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="input-group">
          <label>Location:</label>
          <input value={location} onChange={(e) => setLocation(e.target.value)} />
        </div>
        <div className="input-group">
          <label>Rating:</label>
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">Submit Feedback</button>
      </form>
      <div className="card-grid">
        {feedbackList.map((f) => (
          <FeedbackCard key={f.id} cardData={f} isAdmin={false} />
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;
