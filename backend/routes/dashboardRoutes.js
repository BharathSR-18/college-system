const express = require('express');
const router = express.Router();
const { getAdminDashboard, getStudentDashboard, getStaffDashboard } = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/auth');
router.get('/admin', protect, authorize('admin'), getAdminDashboard);
router.get('/student', protect, authorize('student'), getStudentDashboard);
router.get('/staff', protect, authorize('staff','other_staff'), getStaffDashboard);
module.exports = router;
