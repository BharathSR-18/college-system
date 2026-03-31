const express = require('express');
const router = express.Router();
const { createAlbum, getGallery, getAllAlbums, deleteAlbum, uploadMiddleware } = require('../controllers/galleryController');
const { protect, authorize } = require('../middleware/auth');
router.get('/', getGallery);
router.post('/', protect, authorize('admin'), uploadMiddleware, createAlbum);
router.get('/all', protect, authorize('admin'), getAllAlbums);
router.delete('/:id', protect, authorize('admin'), deleteAlbum);
module.exports = router;
