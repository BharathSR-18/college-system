const User = require('../models/User');
const { Portion } = require('../models/Chat');

// @GET /api/staff
const getAllStaff = async (req, res) => {
  try {
    const staff = await User.find({ role: { $in: ['staff', 'other_staff'] }, isActive: true }).select('-password').sort({ name: 1 });
    res.json({ success: true, staff });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @POST /api/staff
const addStaff = async (req, res) => {
  try {
    const staffData = { ...req.body };
    if (!staffData.password) staffData.password = `Staff@${staffData.phone || '1234'}`;
    const staff = await User.create(staffData);
    res.status(201).json({ success: true, staff: { id: staff._id, name: staff.name, staffId: staff.staffId } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @PUT /api/staff/:id
const updateStaff = async (req, res) => {
  try {
    const staff = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
    res.json({ success: true, staff });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @DELETE /api/staff/:id
const deleteStaff = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Staff deactivated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @POST /api/staff/portion
const updatePortion = async (req, res) => {
  try {
    const portion = await Portion.findOneAndUpdate(
      { staff: req.user._id, subject: req.body.subject, class: req.body.class, chapter: req.body.chapter },
      { ...req.body, staff: req.user._id, lastUpdated: new Date() },
      { upsert: true, new: true }
    );
    res.json({ success: true, portion });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/staff/portions - Admin: view all staff portions
const getAllPortions = async (req, res) => {
  try {
    const portions = await Portion.find().populate('staff', 'name staffId subjectsTeaching').sort({ lastUpdated: -1 });
    res.json({ success: true, portions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/staff/my-portions - Staff: own portions
const getMyPortions = async (req, res) => {
  try {
    const portions = await Portion.find({ staff: req.user._id }).sort({ lastUpdated: -1 });
    res.json({ success: true, portions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getAllStaff, addStaff, updateStaff, deleteStaff, updatePortion, getAllPortions, getMyPortions };
