const pool = require('../Config/db');

// Get all feedback with optional filters
exports.getAllFeedback = async ({ status, category, userId } = {}) => {
  const connection = await pool.getConnection();
  try {
    let sql =
      'SELECT f.id, f.user_id, u.name, f.title, f.description, f.category, f.location, f.rating, f.status, f.created_at FROM feedback f JOIN users u ON f.user_id = u.id';
    const params = [];
    const conditions = [];
    if (userId) {
      conditions.push('f.user_id = ?');
      params.push(userId);
    }
    if (status) {
      conditions.push('f.status = ?');
      params.push(status);
    }
    if (category) {
      conditions.push('f.category = ?');
      params.push(category);
    }
    if (conditions.length) sql += ' WHERE ' + conditions.join(' AND ');
    const [rows] = await connection.query(sql, params);
    return rows;
  } finally {
    connection.release();
  }
};

// Get feedback by ID
exports.getFeedbackById = async (id) => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query(
      'SELECT f.id, f.user_id, u.name, f.title, f.description, f.category, f.location, f.rating, f.status, f.created_at FROM feedback f JOIN users u ON f.user_id = u.id WHERE f.id = ?',
      [id]
    );
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

// Create feedback
exports.createFeedback = async (user_id, title, description, category, location, rating) => {
  const connection = await pool.getConnection();
  try {
    const result = await connection.query(
      'INSERT INTO feedback (user_id, title, description, category, location, rating) VALUES (?, ?, ?, ?, ?, ?)',
      [user_id, title, description, category, location, rating]
    );
    return result[0];
  } finally {
    connection.release();
  }
};

// Update feedback (only updates fields that are provided)
exports.updateFeedback = async (id, updateData) => {
  const connection = await pool.getConnection();
  try {
    const fields = [];
    const values = [];
    
    if (updateData.title !== undefined) {
      fields.push('title = ?');
      values.push(updateData.title);
    }
    if (updateData.description !== undefined) {
      fields.push('description = ?');
      values.push(updateData.description);
    }
    if (updateData.category !== undefined) {
      fields.push('category = ?');
      values.push(updateData.category);
    }
    if (updateData.location !== undefined) {
      fields.push('location = ?');
      values.push(updateData.location);
    }
    if (updateData.rating !== undefined) {
      fields.push('rating = ?');
      values.push(updateData.rating);
    }
    if (updateData.status !== undefined) {
      fields.push('status = ?');
      values.push(updateData.status);
    }
    
    if (fields.length === 0) return; // no fields to update
    
    values.push(id);
    const sql = `UPDATE feedback SET ${fields.join(', ')} WHERE id = ?`;
    await connection.query(sql, values);
  } finally {
    connection.release();
  }
};

// Delete feedback
exports.deleteFeedback = async (id) => {
  const connection = await pool.getConnection();
  try {
    await connection.query('DELETE FROM feedback WHERE id = ?', [id]);
  } finally {
    connection.release();
  }
};
