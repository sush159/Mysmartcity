const express = require('express');
const router = express.Router();
const feedbackController = require('../Controllers/feedbackController');
const auth = require('../Middlewares/auth');

// Protected routes
// list feedback - users see their own, admin sees all (controller handles it)
router.get('/', auth.verifyToken, feedbackController.getAllFeedback);
router.get('/:id', auth.verifyToken, feedbackController.getFeedbackById);

// only regular users may submit feedback
router.post('/', auth.verifyToken, auth.isUser, feedbackController.createFeedback);

// only admins may modify or delete feedback (mark resolved etc.)
router.put('/:id', auth.verifyToken, auth.isAdmin, feedbackController.updateFeedback);
router.delete('/:id', auth.verifyToken, auth.isAdmin, feedbackController.deleteFeedback);

module.exports = router;
