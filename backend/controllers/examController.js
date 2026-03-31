const { Exam, ExamSubmission } = require('../models/Exam');

// @POST /api/exams
const createExam = async (req, res) => {
  try {
    const exam = await Exam.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, exam });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/exams
const getExams = async (req, res) => {
  try {
    const { class: cls } = req.query;
    let query = { isActive: true };
    if (cls) query.class = cls;
    if (req.user.role === 'student') {
      query.class = req.user.class;
      // Only show exams within valid window
    }
    const exams = await Exam.find(query).select('-questions.correctAnswer').sort({ startTime: -1 });
    res.json({ success: true, exams });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/exams/:id - Get exam with questions (for students taking exam)
const getExamById = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ success: false, message: 'Exam not found' });
    // Check if student already submitted
    if (req.user.role === 'student') {
      const existing = await ExamSubmission.findOne({ exam: req.params.id, student: req.user._id });
      if (existing) return res.status(400).json({ success: false, message: 'Already attempted', submission: existing });
    }
    // Remove correct answers for student
    const examObj = exam.toObject();
    if (req.user.role === 'student') {
      examObj.questions = examObj.questions.map(q => { delete q.correctAnswer; return q; });
    }
    res.json({ success: true, exam: examObj });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @POST /api/exams/:id/submit
const submitExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ success: false, message: 'Exam not found' });
    const existing = await ExamSubmission.findOne({ exam: req.params.id, student: req.user._id });
    if (existing) return res.status(400).json({ success: false, message: 'Already submitted' });

    const { answers, startedAt } = req.body;
    let marksObtained = 0;
    
    // Auto-evaluate MCQ
    exam.questions.forEach((q, idx) => {
      if (q.type === 'MCQ' || q.type === 'True/False') {
        const studentAnswer = answers.find(a => a.questionIndex === idx);
        if (studentAnswer && studentAnswer.answer === q.correctAnswer) {
          marksObtained += q.marks;
        }
      }
    });

    const percentage = Math.round((marksObtained / exam.totalMarks) * 100);
    let grade = 'F';
    if (percentage >= 90) grade = 'A+';
    else if (percentage >= 80) grade = 'A';
    else if (percentage >= 70) grade = 'B+';
    else if (percentage >= 60) grade = 'B';
    else if (percentage >= 50) grade = 'C';
    else if (percentage >= 35) grade = 'D';

    const submission = await ExamSubmission.create({
      exam: req.params.id,
      student: req.user._id,
      answers,
      marksObtained,
      percentage,
      grade,
      startedAt: new Date(startedAt),
      submittedAt: new Date(),
      isEvaluated: true
    });
    res.json({ success: true, message: 'Exam submitted!', submission: { marksObtained, percentage, grade, totalMarks: exam.totalMarks } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/exams/:id/results - Staff/Admin view submissions
const getExamResults = async (req, res) => {
  try {
    const submissions = await ExamSubmission.find({ exam: req.params.id })
      .populate('student', 'name studentId class')
      .sort({ marksObtained: -1 });
    res.json({ success: true, submissions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createExam, getExams, getExamById, submitExam, getExamResults };
