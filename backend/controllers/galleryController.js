const Gallery = require('../models/Gallery');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Local storage for uploads (use Cloudinary in production)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads/gallery');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `gallery_${Date.now()}_${file.originalname.replace(/\s+/g, '_')}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) cb(null, true);
  else cb(new Error('Only images allowed'));
}});

const uploadMiddleware = upload.array('images', 20);

// @POST /api/gallery
const createAlbum = async (req, res) => {
  try {
    const images = req.files ? req.files.map(f => ({ url: `/uploads/gallery/${f.filename}`, caption: '' })) : [];
    const album = await Gallery.create({
      ...req.body,
      images,
      uploadedBy: req.user._id
    });
    res.status(201).json({ success: true, album });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/gallery
const getGallery = async (req, res) => {
  try {
    const { category } = req.query;
    let query = { isPublic: true };
    if (category) query.category = category;
    const albums = await Gallery.find(query).populate('uploadedBy', 'name').sort({ eventDate: -1 });
    res.json({ success: true, albums });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/gallery/all - Admin: all albums
const getAllAlbums = async (req, res) => {
  try {
    const albums = await Gallery.find().populate('uploadedBy', 'name').sort({ createdAt: -1 });
    res.json({ success: true, albums });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @DELETE /api/gallery/:id
const deleteAlbum = async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Album deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createAlbum, getGallery, getAllAlbums, deleteAlbum, uploadMiddleware };
