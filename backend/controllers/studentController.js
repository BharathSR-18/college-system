const User = require('../models/User');
const { Attendance } = require('../models/Attendance');
const Marks = require('../models/Marks');

// @GET /api/students - Get all students (admin/staff)
const getAllStudents = async (req, res) => {
  try {
    const { class: cls, section, search } = req.query;
    let query = { role: 'student' };
    if (cls) query.class = cls;
    if (section) query.section = section;
    if (search) query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { studentId: { $regex: search, $options: 'i' } },
      { admissionNo: { $regex: search, $options: 'i' } }
    ];
    const students = await User.find(query).select('-password').sort({ name: 1 });
    res.json({ success: true, count: students.length, students });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/students/:id - Get single student
const getStudent = async (req, res) => {
  try {
    const student = await User.findById(req.params.id).select('-password');
    if (!student || student.role !== 'student') return res.status(404).json({ success: false, message: 'Student not found' });
    res.json({ success: true, student });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @POST /api/students - Add student (admin only)
const addStudent = async (req, res) => {
  try {
    const studentData = { ...req.body, role: 'student' };
    if (!studentData.password) studentData.password = `Student@${studentData.phone || '1234'}`;
    const student = await User.create(studentData);
    res.status(201).json({ success: true, message: 'Student added successfully', student: { id: student._id, name: student.name, studentId: student.studentId, email: student.email } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @PUT /api/students/:id - Update student
const updateStudent = async (req, res) => {
  try {
    const student = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).select('-password');
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
    res.json({ success: true, message: 'Student updated', student });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @DELETE /api/students/:id - Soft delete
const deleteStudent = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Student deactivated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/students/:id/dashboard - Student dashboard data
const getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.params.id || req.user.id;
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const [attendance, marks] = await Promise.all([
      Attendance.find({ student: studentId, date: { $gte: startOfMonth } }),
      Marks.find({ student: studentId, isPublished: true })
    ]);

    const presentDays = attendance.filter(a => a.status === 'Present').length;
    const totalDays = attendance.length;
    const attendancePercent = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

    res.json({ success: true, data: { attendancePercent, presentDays, totalDays, recentMarks: marks.slice(-5), totalExams: marks.length } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getAllStudents, getStudent, addStudent, updateStudent, deleteStudent, getStudentDashboard };
