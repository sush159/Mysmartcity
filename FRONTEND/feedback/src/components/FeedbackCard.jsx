import React from 'react';

/**
 * cardData: { title, category, location, description, status, id }
 * onResolve: optional callback when admin clicks resolve
 * isAdmin: boolean to show resolve button
 */
const FeedbackCard = ({ cardData, onResolve, isAdmin }) => {
  const { title, category, location, description, status } = cardData;
  const statusClass = status === 'Resolved' ? 'resolved' : 'pending';
  const catColors = {
    Infrastructure: '#ff8c00',
    Service: '#1e90ff',
    Other: '#6a5acd',
  };
  const catStyle = { background: catColors[category] || '#e0e0e0', color: '#fff' };

  return (
    <div className="feedback-card">
      <div className="title">{title}</div>
      <div className="badge category" style={catStyle}>{category}</div>
      <div className="location">{location}</div>
      <div className="description">{description.length > 100 ? `${description.slice(0,100)}...` : description}</div>
      <div>
        <span className={`badge ${statusClass}`}>{status}</span>
      </div>
      {isAdmin && status === 'Pending' && (
        <button className="resolve" onClick={() => onResolve(cardData.id)}>
          Mark as Resolved
        </button>
      )}
    </div>
  );
};

export default FeedbackCard;
