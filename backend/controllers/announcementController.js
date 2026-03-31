const Announcement = require('../models/Announcement');
const User = require('../models/User');
const axios = require('axios');

const sendSMS = async (phone, message) => {
  try {
    if (!process.env.FAST2SMS_API_KEY) return false;
    await axios.post('https://www.fast2sms.com/dev/bulkV2', {
      route: 'q', message, language: 'english', flash: 0, numbers: phone
    }, { headers: { authorization: process.env.FAST2SMS_API_KEY } });
    return true;
  } catch (err) { return false; }
};

// @POST /api/announcements
const createAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.create({ ...req.body, postedBy: req.user._id });
    
    // Send SMS to target audience
    if (req.body.sendSMS) {
      const audience = req.body.targetAudience || ['all'];
      let roleQuery = {};
      if (!audience.includes('all')) {
        const roles = audience.filter(a => ['students', 'staff', 'parents', 'other_staff'].includes(a));
        if (roles.length > 0) roleQuery.role = { $in: roles.map(r => r === 'students' ? 'student' : r === 'parents' ? 'parent' : r) };
      }
      const users = await User.find({ ...roleQuery, isActive: true }).select('phone parentPhone role');
      const phones = [...new Set(users.map(u => u.phone || u.parentPhone).filter(Boolean))];
      const msg = `${announcement.title}: ${announcement.content.substring(0, 100)}... -Sri Lakshminarasimhaswamy College`;
      if (phones.length > 0) {
        await sendSMS(phones.join(','), msg);
        await Announcement.findByIdAndUpdate(announcement._id, { smsSent: true });
      }
    }
    
    res.status(201).json({ success: true, message: 'Announcement created', announcement });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/announcements
const getAnnouncements = async (req, res) => {
  try {
    const { role } = req.user;
    let query = { isActive: true };
    const audience = role === 'student' ? 'students' : role === 'parent' ? 'parents' : role;
    if (role !== 'admin') {
      query.$or = [
        { targetAudience: 'all' },
        { targetAudience: audience }
      ];
    }
    const announcements = await Announcement.find(query)
      .populate('postedBy', 'name role')
      .sort({ createdAt: -1 })
      .limit(50);
    res.json({ success: true, announcements });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/announcements/all - Admin only: see all
const getAllAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find()
      .populate('postedBy', 'name role')
      .sort({ createdAt: -1 });
    res.json({ success: true, announcements });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @PUT /api/announcements/:id
const updateAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, announcement });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @DELETE /api/announcements/:id
const deleteAnnouncement = async (req, res) => {
  try {
    await Announcement.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Announcement deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createAnnouncement, getAnnouncements, getAllAnnouncements, updateAnnouncement, deleteAnnouncement };
