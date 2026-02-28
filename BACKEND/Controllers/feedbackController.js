const feedbackModel = require('../Models/feedbackModel');

// Get all feedback (optionally filtered by query params)
exports.getAllFeedback = async (req, res) => {
  try {
    const { status, category } = req.query;
    // if not admin, only show own feedback
    let userId;
    if (req.user && req.user.role !== 'admin') {
      userId = req.user.id;
    }
    const feedback = await feedbackModel.getAllFeedback({ status, category, userId });
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get feedback by ID
exports.getFeedbackById = async (req, res) => {
  try {
    const feedback = await feedbackModel.getFeedbackById(req.params.id);
    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    // non-admin users can only view their own feedback
    if (req.user.role !== 'admin' && feedback.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create feedback
exports.createFeedback = async (req, res) => {
  try {
    const user_id = req.user.id; // trust token
    const { title, description, category, location, rating } = req.body;
    const result = await feedbackModel.createFeedback(
      user_id,
      title,
      description,
      category,
      location,
      rating
    );
    res.status(201).json({ id: result.insertId, message: 'Feedback created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update feedback
exports.updateFeedback = async (req, res) => {
  try {
    await feedbackModel.updateFeedback(req.params.id, req.body);
    res.json({ message: 'Feedback updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete feedback
exports.deleteFeedback = async (req, res) => {
  try {
    await feedbackModel.deleteFeedback(req.params.id);
    res.json({ message: 'Feedback deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
