const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const cron = require('node-cron');

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-college-frontend.vercel.app'] 
    : ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// DB Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/staff', require('./routes/staffRoutes'));
app.use('/api/attendance', require('./routes/attendanceRoutes'));
app.use('/api/marks', require('./routes/marksRoutes'));
app.use('/api/announcements', require('./routes/announcementRoutes'));
app.use('/api/learning', require('./routes/learningRoutes'));
app.use('/api/exams', require('./routes/examRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));
app.use('/api/chat', require('./routes/chatRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'College System API Running',
    college: 'Sri Lakshminarasimhaswamy Arts & Commerce PU College',
    time: new Date().toISOString()
  });
});

// Cron: Daily attendance SMS (runs at 10 AM IST)
cron.schedule('30 4 * * *', async () => {
  console.log('Running daily attendance alert cron...');
  try {
    const { sendAbsenceAlerts } = require('./controllers/attendanceController');
    // await sendAbsenceAlerts();
  } catch (err) {
    console.error('Cron error:', err);
  }
}, { timezone: 'Asia/Kolkata' });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📚 College Management System Active`);
});
