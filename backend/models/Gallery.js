const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  eventDate: { type: Date, required: true },
  category: { type: String, enum: ['Cultural', 'Sports', 'Academic', 'Annual Day', 'Farewell', 'Other'], default: 'Other' },
  images: [{ 
    url: { type: String, required: true },
    caption: { type: String },
    cloudinaryId: { type: String }
  }],
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isPublic: { type: Boolean, default: true },
  views: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);
