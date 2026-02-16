const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const authMiddleware = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// AI routes
router.post('/categorize', aiController.autoCategorize);
router.get('/analyze', aiController.analyzeSpending);
router.get('/suggestions', aiController.getSavingsSuggestions);
router.get('/predict', aiController.predictExpenses);

module.exports = router;
