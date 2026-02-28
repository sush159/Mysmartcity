const express = require('express');
const router = express.Router();
const userController = require('../Controllers/userController');
const auth = require('../Middlewares/auth');

// Public routes
router.post('/register', userController.createUser); // returns token
router.post('/login', userController.loginUser);

// Protected routes (admin only for listing)
router.get('/', auth.verifyToken, auth.isAdmin, userController.getAllUsers);
router.get('/:id', auth.verifyToken, userController.getUserById);
router.put('/:id', auth.verifyToken, userController.updateUser);
router.delete('/:id', auth.verifyToken, userController.deleteUser);

module.exports = router;
