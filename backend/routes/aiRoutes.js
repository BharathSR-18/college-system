const express = require('express');
const router = express.Router();
const { aiChat, generateStudyPlan } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');
router.post('/chat', protect, aiChat);
router.post('/study-planner', protect, generateStudyPlan);
module.exports = router;
