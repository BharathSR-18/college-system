const Marks = require('../models/Marks');
const User = require('../models/User');

// @POST /api/marks/enter
const enterMarks = async (req, res) => {
  try {
    const { marksData } = req.body; // array of mark objects
    const results = [];
    for (const mark of marksData) {
      const saved = await Marks.findOneAndUpdate(
        { student: mark.studentId, exam: mark.exam, subject: mark.subject, academicYear: mark.academicYear },
        { ...mark, student: mark.studentId, enteredBy: req.user._id },
        { upsert: true, new: true }
      );
      results.push(saved);
    }
    res.json({ success: true, message: `${results.length} marks entered`, results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/marks/student/:id
const getStudentMarks = async (req, res) => {
  try {
    const { academicYear, exam } = req.query;
    let query = { student: req.params.id };
    if (academicYear) query.academicYear = academicYear;
    if (exam) query.exam = exam;
    // Students can only see published marks
    if (req.user.role === 'student' || req.user.role === 'parent') query.isPublished = true;
    const marks = await Marks.find(query).sort({ createdAt: -1 });
    res.json({ success: true, marks });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/marks/class/:class - Get class marks for an exam
const getClassMarks = async (req, res) => {
  try {
    const { exam, subject, academicYear } = req.query;
    const students = await User.find({ role: 'student', class: req.params.class, isActive: true }).select('name studentId');
    const marks = await Marks.find({ exam, subject, academicYear }).populate('student', 'name studentId class');
    res.json({ success: true, students, marks });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @PUT /api/marks/publish/:exam - Admin publishes results
const publishResults = async (req, res) => {
  try {
    const { exam, class: cls, academicYear } = req.body;
    const updated = await Marks.updateMany(
      { exam, ...(cls && { class: cls }), ...(academicYear && { academicYear }) },
      { isPublished: true, publishedAt: new Date(), publishedBy: req.user._id }
    );
    res.json({ success: true, message: `Results published for ${updated.modifiedCount} records` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/marks/report/:studentId - Full report card
const getReportCard = async (req, res) => {
  try {
    const student = await User.findById(req.params.studentId).select('-password');
    const marks = await Marks.find({ student: req.params.studentId, isPublished: true }).sort({ createdAt: -1 });
    // Group by exam
    const grouped = marks.reduce((acc, mark) => {
      if (!acc[mark.exam]) acc[mark.exam] = [];
      acc[mark.exam].push(mark);
      return acc;
    }, {});
    res.json({ success: true, student, grouped });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { enterMarks, getStudentMarks, getClassMarks, publishResults, getReportCard };
