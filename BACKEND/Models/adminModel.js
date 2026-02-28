const pool = require('../Config/db');

// Get all activities
exports.getAllActivities = async () => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(
      'SELECT a.id, a.admin_id, u.name, a.action, a.feedback_id, a.details, a.created_at FROM admin_activities a JOIN users u ON a.admin_id = u.id ORDER BY a.created_at DESC'
    );
    return rows;
  } finally {
    connection.release();
  }
};

// Get activities by admin ID
exports.getActivitiesByAdminId = async (adminId) => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(
      'SELECT id, admin_id, action, feedback_id, details, created_at FROM admin_activities WHERE admin_id = ? ORDER BY created_at DESC',
      [adminId]
    );
    return rows;
  } finally {
    connection.release();
  }
};

// Log activity
exports.logActivity = async (admin_id, action, feedback_id, details) => {
  const connection = await pool.getConnection();
  try {
    const result = await connection.query(
      'INSERT INTO admin_activities (admin_id, action, feedback_id, details) VALUES (?, ?, ?, ?)',
      [admin_id, action, feedback_id, details]
    );
    return result[0];
  } finally {
    connection.release();
  }
};

// Get dashboard statistics
exports.getDashboardStats = async () => {
  const connection = await pool.getConnection();
  try {
    const [totalUsers] = await connection.query('SELECT COUNT(*) as count FROM users');
    const [totalFeedback] = await connection.query('SELECT COUNT(*) as count FROM feedback');
    const [pendingFeedback] = await connection.query('SELECT COUNT(*) as count FROM feedback WHERE status = "pending"');
    const [averageRating] = await connection.query('SELECT AVG(rating) as average FROM feedback');

    return {
      totalUsers: totalUsers[0].count,
      totalFeedback: totalFeedback[0].count,
      pendingFeedback: pendingFeedback[0].count,
      averageRating: averageRating[0].average || 0,
    };
  } finally {
    connection.release();
  }
};
