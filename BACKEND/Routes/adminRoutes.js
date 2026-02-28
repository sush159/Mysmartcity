const express = require('express');
const router = express.Router();
const adminController = require('../Controllers/adminController');
const auth = require('../Middlewares/auth');

// Admin protected routes
router.get('/activities', auth.verifyToken, auth.isAdmin, adminController.getAllActivities);
router.get('/activities/:adminId', auth.verifyToken, auth.isAdmin, adminController.getActivitiesByAdminId);
router.post('/activity/log', auth.verifyToken, auth.isAdmin, adminController.logActivity);
router.get('/dashboard/stats', auth.verifyToken, auth.isAdmin, adminController.getDashboardStats);

module.exports = router;
