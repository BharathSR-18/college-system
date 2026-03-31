const mongoose = require('mongoose');

const learningSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { 
    type: String, 
    required: true,
    enum: ['History', 'Political Science', 'Economics', 'Sociology', 'Geography', 'Kannada', 'English', 'Other']
  },
  class: { type: String, enum: ['1st PUC', '2nd PUC', 'Both'], required: true },
  type: { type: String, enum: ['Video', 'PDF', 'Notes', 'Assignment', 'Question Paper'], required: true },
  youtubeUrl: { type: String },
  fileUrl: { type: String },
  description: { type: String },
  chapter: { type: String },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true },
  views: { type: Number, default: 0 },
  downloads: { type: Number, default: 0 },
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Learning', learningSchema);
