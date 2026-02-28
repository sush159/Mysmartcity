const pool = require('../Config/db');
const bcrypt = require('bcryptjs');

// Get all users
exports.getAllUsers = async () => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query('SELECT id, name, email, role, created_at FROM users');
    return rows;
  } finally {
    connection.release();
  }
};

// Get user by ID
exports.getUserById = async (id) => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [id]);
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

// Get user by email (used for login)
exports.getUserByEmail = async (email) => {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

// Create user (role can be 'user' or 'admin')
exports.createUser = async (name, email, password, role = 'user') => {
  const connection = await pool.getConnection();
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await connection.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, role]
    );
    return result[0];
  } finally {
    connection.release();
  }
};

// Update user
exports.updateUser = async (id, name, email) => {
  const connection = await pool.getConnection();
  try {
    await connection.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id]);
  } finally {
    connection.release();
  }
};

// Delete user
exports.deleteUser = async (id) => {
  const connection = await pool.getConnection();
  try {
    await connection.query('DELETE FROM users WHERE id = ?', [id]);
  } finally {
    connection.release();
  }
};
