const userModel = require('../Models/userModel');

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await userModel.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get user by ID
exports.getUserById = async (req, res) => {
  try {
    // only admin or the user themselves
    if (req.user.role !== 'admin' && req.user.id !== parseInt(req.params.id, 10)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    const user = await userModel.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create user (registration)
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role, secret } = req.body;
    const existing = await userModel.getUserByEmail(email);
    if (existing) {
      return res.status(400).json({ error: 'Email already registered' });
    }
    // if registering admin, verify secret
    let userRole = 'user';
    if (role === 'admin') {
      if (secret !== process.env.ADMIN_SECRET) {
        return res.status(403).json({ error: 'Invalid admin secret code' });
      }
      userRole = 'admin';
    }
    const result = await userModel.createUser(name, email, password, userRole);
    // return token automatically
    const user = await userModel.getUserById(result.insertId);
    const token = require('../Utils/generateToken').generateToken(user.id, user.role, user.name);
    res.status(201).json({ id: result.insertId, token, message: 'User created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    await userModel.updateUser(req.params.id, name, email);
    res.json({ message: 'User updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    // only admin or the owner may delete
    if (req.user.role !== 'admin' && req.user.id !== parseInt(req.params.id, 10)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    await userModel.deleteUser(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// User login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const bcrypt = require('bcryptjs');
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const token = require('../Utils/generateToken').generateToken(user.id, user.role, user.name);
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
