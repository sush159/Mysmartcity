const jwt = require('jsonwebtoken');
require('dotenv').config();

// Generate JWT Token
// now includes name so frontend can display user info without extra round-trip
exports.generateToken = (userId, role, name) => {
  const payload = { id: userId, role: role };
  if (name) payload.name = name;
  const token = jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  return token;
};

// Verify JWT Token
exports.verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (err) {
    return null;
  }
};
