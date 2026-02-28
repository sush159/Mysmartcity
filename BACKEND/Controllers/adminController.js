const adminModel = require('../Models/adminModel');

// Get all admin activities
exports.getAllActivities = async (req, res) => {
  try {
    const activities = await adminModel.getAllActivities();
    res.json(activities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get activities by admin ID
exports.getActivitiesByAdminId = async (req, res) => {
  try {
    const activities = await adminModel.getActivitiesByAdminId(req.params.adminId);
    res.json(activities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Log admin activity
exports.logActivity = async (req, res) => {
  try {
    const { admin_id, action, feedback_id, details } = req.body;
    const result = await adminModel.logActivity(admin_id, action, feedback_id, details);
    res.status(201).json({ id: result.insertId, message: 'Activity logged successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const stats = await adminModel.getDashboardStats();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
