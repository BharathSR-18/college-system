const User = require('../models/User');
const { Attendance } = require('../models/Attendance');
const Marks = require('../models/Marks');
const Announcement = require('../models/Announcement');
const Learning = require('../models/Learning');

// @GET /api/dashboard/admin
const getAdminDashboard = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [totalStudents, totalStaff, totalAnnouncements, totalMaterials,
      presentToday, absentToday, recentAnnouncements] = await Promise.all([
      User.countDocuments({ role: 'student', isActive: true }),
      User.countDocuments({ role: { $in: ['staff', 'other_staff'] }, isActive: true }),
      Announcement.countDocuments({ isActive: true }),
      Learning.countDocuments({ isActive: true }),
      Attendance.countDocuments({ date: { $gte: today }, status: 'Present' }),
      Attendance.countDocuments({ date: { $gte: today }, status: 'Absent' }),
      Announcement.find({ isActive: true }).populate('postedBy', 'name').sort({ createdAt: -1 }).limit(5)
    ]);

    const studentsByClass = await User.aggregate([
      { $match: { role: 'student', isActive: true } },
      { $group: { _id: '$class', count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      stats: { totalStudents, totalStaff, totalAnnouncements, totalMaterials, presentToday, absentToday },
      studentsByClass,
      recentAnnouncements
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/dashboard/student
const getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.user._id;
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const [monthAttendance, recentMarks, announcements] = await Promise.all([
      Attendance.find({ student: studentId, date: { $gte: startOfMonth } }),
      Marks.find({ student: studentId, isPublished: true }).sort({ createdAt: -1 }).limit(5),
      Announcement.find({
        isActive: true,
        $or: [{ targetAudience: 'all' }, { targetAudience: 'students' }, { targetAudience: req.user.class }]
      }).sort({ createdAt: -1 }).limit(5)
    ]);

    const present = monthAttendance.filter(a => a.status === 'Present').length;
    const total = monthAttendance.length;
    const attendancePercent = total > 0 ? Math.round((present / total) * 100) : 0;

    res.json({
      success: true,
      attendance: { present, absent: total - present, total, percentage: attendancePercent },
      recentMarks,
      announcements
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/dashboard/staff
const getStaffDashboard = async (req, res) => {
  try {
    const [myStudents, announcements] = await Promise.all([
      User.countDocuments({ role: 'student', isActive: true }),
      Announcement.find({ isActive: true, $or: [{ targetAudience: 'all' }, { targetAudience: 'staff' }] })
        .sort({ createdAt: -1 }).limit(5)
    ]);
    res.json({ success: true, stats: { myStudents }, announcements });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getAdminDashboard, getStudentDashboard, getStaffDashboard };
