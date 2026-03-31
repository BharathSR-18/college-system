const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ['Present', 'Absent', 'Late', 'Holiday'], required: true },
  subject: { type: String },
  period: { type: Number },
  markedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  smsSent: { type: Boolean, default: false },
  remarks: { type: String }
}, { timestamps: true });

// Unique attendance per student per date per subject
attendanceSchema.index({ student: 1, date: 1, subject: 1 }, { unique: true, sparse: true });

const staffAttendanceSchema = new mongoose.Schema({
  staff: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ['Present', 'Absent', 'Half Day', 'Leave', 'Holiday'], required: true },
  checkIn: { type: String },
  checkOut: { type: String },
  markedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  remarks: { type: String }
}, { timestamps: true });

staffAttendanceSchema.index({ staff: 1, date: 1 }, { unique: true });

const Attendance = mongoose.model('Attendance', attendanceSchema);
const StaffAttendance = mongoose.model('StaffAttendance', staffAttendanceSchema);

module.exports = { Attendance, StaffAttendance };
