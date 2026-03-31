const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  type: { type: String, enum: ['General', 'Exam', 'Event', 'Holiday', 'Result', 'Urgent'], default: 'General' },
  targetAudience: [{ 
    type: String, 
    enum: ['all', 'students', 'staff', 'parents', 'other_staff', '1st PUC', '2nd PUC'] 
  }],
  scheduledFor: { type: Date }, // specific date to announce
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true },
  smsSent: { type: Boolean, default: false },
  emailSent: { type: Boolean, default: false },
  attachments: [{ type: String }],
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
  views: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Announcement', announcementSchema);
