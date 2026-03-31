const Learning = require('../models/Learning');

// @POST /api/learning
const addMaterial = async (req, res) => {
  try {
    const material = await Learning.create({ ...req.body, uploadedBy: req.user._id });
    res.status(201).json({ success: true, material });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/learning
const getMaterials = async (req, res) => {
  try {
    const { subject, class: cls, type } = req.query;
    let query = { isActive: true };
    if (subject) query.subject = subject;
    if (cls) query.$or = [{ class: cls }, { class: 'Both' }];
    if (type) query.type = type;
    const materials = await Learning.find(query).populate('uploadedBy', 'name').sort({ createdAt: -1 });
    res.json({ success: true, materials });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @PUT /api/learning/:id
const updateMaterial = async (req, res) => {
  try {
    const material = await Learning.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, material });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @DELETE /api/learning/:id
const deleteMaterial = async (req, res) => {
  try {
    await Learning.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Material removed' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @PUT /api/learning/:id/view
const incrementView = async (req, res) => {
  try {
    await Learning.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { addMaterial, getMaterials, updateMaterial, deleteMaterial, incrementView };
