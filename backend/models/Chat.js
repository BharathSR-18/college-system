const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  content: { type: String, required: true },
  type: { type: String, enum: ['text', 'file', 'image'], default: 'text' },
  fileUrl: { type: String },
  isRead: { type: Boolean, default: false },
  readAt: { type: Date },
  conversationId: { type: String, required: true } // sorted user IDs joined
}, { timestamps: true });

const portionSchema = new mongoose.Schema({
  staff: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  class: { type: String, required: true },
  chapter: { type: String, required: true },
  totalTopics: { type: Number, default: 0 },
  coveredTopics: { type: Number, default: 0 },
  completionPercentage: { type: Number, default: 0 },
  lastUpdated: { type: Date, default: Date.now },
  notes: { type: String }
}, { timestamps: true });

portionSchema.pre('save', function(next) {
  if (this.totalTopics > 0) {
    this.completionPercentage = Math.round((this.coveredTopics / this.totalTopics) * 100);
  }
  next();
});

const Message = mongoose.model('Message', messageSchema);
const Portion = mongoose.model('Portion', portionSchema);

module.exports = { Message, Portion };
