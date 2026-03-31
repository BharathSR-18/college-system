const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  type: { type: String, enum: ['MCQ', 'Descriptive', 'True/False'], required: true },
  options: [String], // for MCQ
  correctAnswer: { type: String },
  marks: { type: Number, default: 1 }
});

const examSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  class: { type: String, required: true },
  duration: { type: Number, required: true }, // in minutes
  totalMarks: { type: Number, required: true },
  questions: [questionSchema],
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  instructions: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true },
  allowedAttempts: { type: Number, default: 1 }
}, { timestamps: true });

const examSubmissionSchema = new mongoose.Schema({
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answers: [{ questionIndex: Number, answer: String }],
  marksObtained: { type: Number },
  percentage: { type: Number },
  grade: { type: String },
  startedAt: { type: Date },
  submittedAt: { type: Date },
  timeTaken: { type: Number }, // minutes
  isEvaluated: { type: Boolean, default: false }
}, { timestamps: true });

const Exam = mongoose.model('Exam', examSchema);
const ExamSubmission = mongoose.model('ExamSubmission', examSubmissionSchema);

module.exports = { Exam, ExamSubmission };
