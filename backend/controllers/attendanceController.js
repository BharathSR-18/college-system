const { Attendance, StaffAttendance } = require('../models/Attendance');
const User = require('../models/User');
const axios = require('axios');

// Send SMS via Fast2SMS
const sendSMS = async (phone, message) => {
  try {
    if (!process.env.FAST2SMS_API_KEY) return;
    await axios.post('https://www.fast2sms.com/dev/bulkV2', {
      route: 'q',
      message,
      language: 'english',
      flash: 0,
      numbers: phone
    }, {
      headers: { authorization: process.env.FAST2SMS_API_KEY }
    });
    return true;
  } catch (err) {
    console.error('SMS Error:', err.message);
    return false;
  }
};

// @POST /api/attendance/mark - Mark student attendance
const markAttendance = async (req, res) => {
  try {
    const { date, attendanceData, subject } = req.body;
    // attendanceData: [{ studentId, status }]
    const results = [];
    for (const record of attendanceData) {
      try {
        const attendance = await Attendance.findOneAndUpdate(
          { student: record.studentId, date: new Date(date), subject: subject || 'General' },
          { status: record.status, markedBy: req.user._id, subject: subject || 'General' },
          { upsert: true, new: true }
        );
        
        // Send SMS for absent students
        if (record.status === 'Absent' && !attendance.smsSent) {
          const student = await User.findById(record.studentId);
          if (student && student.parentPhone) {
            const dateStr = new Date(date).toLocaleDateString('en-IN');
            const msg = `Dear Parent, ${student.name} (${student.studentId}) was ABSENT on ${dateStr}. Please contact: ${process.env.COLLEGE_PHONE}. -Sri Lakshminarasimhaswamy College`;
            const sent = await sendSMS(student.parentPhone, msg);
            if (sent) {
              await Attendance.findByIdAndUpdate(attendance._id, { smsSent: true });
            }
          }
        }
        results.push({ studentId: record.studentId, status: 'success' });
      } catch (e) {
        results.push({ studentId: record.studentId, status: 'error', error: e.message });
      }
    }
    res.json({ success: true, message: 'Attendance marked', results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/attendance/student/:id - Get student attendance
const getStudentAttendance = async (req, res) => {
  try {
    const { month, year } = req.query;
    let dateFilter = {};
    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0);
      dateFilter = { date: { $gte: start, $lte: end } };
    }
    const attendance = await Attendance.find({ student: req.params.id, ...dateFilter }).sort({ date: -1 });
    const stats = {
      total: attendance.length,
      present: attendance.filter(a => a.status === 'Present').length,
      absent: attendance.filter(a => a.status === 'Absent').length,
      late: attendance.filter(a => a.status === 'Late').length
    };
    stats.percentage = stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0;
    res.json({ success: true, attendance, stats });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/attendance/class - Get class attendance for a date
const getClassAttendance = async (req, res) => {
  try {
    const { date, class: cls, subject } = req.query;
    const students = await User.find({ role: 'student', class: cls, isActive: true }).select('-password');
    const attendance = await Attendance.find({ date: new Date(date), subject: subject || 'General' })
      .populate('student', 'name studentId class section');
    res.json({ success: true, students, attendance });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @POST /api/attendance/staff/mark
const markStaffAttendance = async (req, res) => {
  try {
    const { staffId, date, status, checkIn, checkOut, remarks } = req.body;
    const attendance = await StaffAttendance.findOneAndUpdate(
      { staff: staffId, date: new Date(date) },
      { status, checkIn, checkOut, remarks, markedBy: req.user._id },
      { upsert: true, new: true }
    );
    res.json({ success: true, attendance });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/attendance/staff/:id
const getStaffAttendance = async (req, res) => {
  try {
    const { month, year } = req.query;
    let dateFilter = {};
    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0);
      dateFilter = { date: { $gte: start, $lte: end } };
    }
    const attendance = await StaffAttendance.find({ staff: req.params.id, ...dateFilter }).sort({ date: -1 });
    res.json({ success: true, attendance });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { markAttendance, getStudentAttendance, getClassAttendance, markStaffAttendance, getStaffAttendance };
