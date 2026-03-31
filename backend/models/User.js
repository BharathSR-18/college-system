const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['admin', 'staff', 'student', 'parent', 'other_staff'], 
    required: true 
  },
  profileImage: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
  // Student specific
  studentId: { type: String, unique: true, sparse: true },
  admissionNo: { type: String, unique: true, sparse: true },
  class: { type: String }, // '1st PUC' or '2nd PUC'
  section: { type: String },
  subjects: [{ type: String }],
  parentPhone: { type: String },
  parentName: { type: String },
  address: { type: String },
  dateOfBirth: { type: Date },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  bloodGroup: { type: String },
  admissionYear: { type: Number },
  // Staff specific
  staffId: { type: String, unique: true, sparse: true },
  designation: { type: String },
  subjectsTeaching: [{ type: String }],
  qualification: { type: String },
  experience: { type: Number },
  joiningDate: { type: Date },
  // Parent specific
  linkedStudentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  lastLogin: { type: Date },
  fcmToken: { type: String } // for push notifications
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Auto-generate IDs
userSchema.pre('save', async function(next) {
  if (this.isNew) {
    if (this.role === 'student' && !this.studentId) {
      const count = await this.constructor.countDocuments({ role: 'student' });
      this.studentId = `STU${String(count + 1).padStart(4, '0')}`;
    }
    if ((this.role === 'staff' || this.role === 'other_staff') && !this.staffId) {
      const count = await this.constructor.countDocuments({ role: { $in: ['staff', 'other_staff'] } });
      this.staffId = `STF${String(count + 1).padStart(4, '0')}`;
    }
  }
  next();
});

module.exports = mongoose.model('User', userSchema);
