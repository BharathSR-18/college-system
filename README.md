# 🏫 Digital Arts College Management System (MERN)

## ಶ್ರೀ ಲಕ್ಷ್ಮೀನರಸಿಂಹಸ್ವಾಮಿ ಕಲಾ ಮತ್ತು ವಾಣಿಜ್ಯ ಪದವಿ ಪೂರ್ವ ಕಾಲೇಜು, ಎಚ್.ಡಿ. ಪುರ

**Principal:** Sri Rangaswamy J | 📞 9341112393  
**Location:** Horakeredevarapura, Holalkere Taluk, Chitradurga District, Karnataka – 577557

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ → [nodejs.org](https://nodejs.org)
- **MongoDB** (free Atlas cloud) → [cloud.mongodb.com](https://cloud.mongodb.com)
- A text editor (VS Code recommended)

---

## 📦 Installation

### Windows
```
1. Double-click: SETUP.bat
2. Edit: backend\.env  (add your MongoDB URI)
3. Double-click: SEED.bat  (add demo data)
4. Double-click: START.bat
5. Open browser: http://localhost:5173
```

### Linux / Mac
```bash
chmod +x setup.sh start.sh seed.sh
./setup.sh
# Edit backend/.env
./seed.sh
./start.sh
```

### Manual Setup
```bash
# 1. Install dependencies
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# 2. Configure environment
cp backend/.env.example backend/.env
# Edit backend/.env with your MongoDB URI

# 3. Seed demo data
cd backend && node scripts/seed.js

# 4. Start development servers
# Terminal 1:
cd backend && npm run dev

# Terminal 2:
cd frontend && npm run dev

# 5. Open http://localhost:5173
```

---

## ⚙️ Environment Configuration

Edit `backend/.env`:

```env
# Required
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/college_db
JWT_SECRET=any_random_long_string_here_min_32_chars

# Optional - for SMS alerts (Fast2SMS India, free tier)
FAST2SMS_API_KEY=your_key_from_fast2sms.com

# Optional - for email alerts
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
```

### Getting MongoDB URI (Free):
1. Go to [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create free account → New Project → Build Database (M0 Free)
3. Create user with username & password
4. Add IP: 0.0.0.0/0 (allow all)
5. Click "Connect" → "Connect your application" → Copy URI
6. Replace `<password>` with your password

---

## 🔐 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| 👑 Admin (Principal) | principal@slnpucollege.edu.in | Admin@1234 |
| 👨‍🏫 Staff | nagaraj@slnpucollege.edu.in | Staff@1234 |
| 👨‍� Student | priya@student.in | Student@1234 |
| 👪 Parent | parent@slnpucollege.edu.in | Parent@1234 |

---

## 🏗️ Project Structure

```
college-system/
├── backend/                  # Node.js + Express API
│   ├── controllers/          # Business logic
│   ├── models/               # MongoDB schemas
│   ├── routes/               # API routes
│   ├── middleware/           # Auth middleware
│   ├── scripts/              # Seed script
│   ├── uploads/              # File uploads
│   ├── .env.example          # Environment template
│   └── server.js             # Entry point
│
├── frontend/                 # React + Vite + Tailwind
│   └── src/
│       ├── pages/
│       │   ├── public/       # Landing, Gallery
│       │   ├── auth/         # Login
│       │   ├── admin/        # Admin portal
│       │   ├── staff/        # Staff portal
│       │   ├── student/      # Student portal
│       │   ├── parent/       # Parent portal
│       │   └── shared/       # Chat, Announcements
│       ├── components/
│       │   └── common/       # Sidebar, Topbar
│       ├── context/          # Auth context
│       └── services/         # API service
│
├── SETUP.bat                 # Windows setup
├── START.bat                 # Windows start
├── SEED.bat                  # Windows seed
├── setup.sh                  # Linux/Mac setup
├── start.sh                  # Linux/Mac start
└── seed.sh                   # Linux/Mac seed
```

---

## 📱 Features

### 👑 Admin (Principal) Portal
- Dashboard with charts (students, attendance stats)
- Student management (add, edit, deactivate, search)
- Staff management (add, edit, subject allocation)
- Attendance overview & manual marking
- Marks entry & result publishing
- Announcement creation (send SMS to all/students/staff/parents)
- **Event gallery** – upload college event photos (admin only)
- Online exam creation
- Syllabus portion tracker
- Student–Staff messaging

### 👨‍🏫 Staff Portal
- Mark daily attendance (auto SMS to parents for absences)
- Enter exam marks
- Upload learning materials (YouTube videos + PDFs)
- Create online exams
- Update syllabus portion completion
- Messaging with students and admin

### 👨‍🎓 Student Portal
- Dashboard with attendance % and latest announcements
- View monthly attendance records
- View published marks & report cards
- Study materials (subject-wise videos, PDFs, notes)
- Take online exams with timer
- 🤖 AI Study Assistant (24/7 chatbot for study help)
- AI Study Planner (personalized daily schedule)
- Chat with teachers
- Personal profile & password change

### 👪 Parent Portal
- View college announcements
- Auto SMS alerts when child is absent
- College contact information

### 🌐 Public Pages
- Professional landing page (Kannada + English)
- Event photo gallery (public)
- College location map (Google Maps)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (role-based) |
| Charts | Recharts |
| SMS | Fast2SMS API |
| PWA | Vite PWA Plugin |
| Icons | React Icons |

---

## 🌍 Deployment

### Deploy Backend (Render.com – Free)
1. Push to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect GitHub repo → Root: `backend`
4. Build: `npm install` | Start: `npm start`
5. Add environment variables from `.env`

### Deploy Frontend (Vercel – Free)
1. Go to [vercel.com](https://vercel.com) → New Project
2. Connect GitHub repo → Root: `frontend`
3. Add env: `VITE_API_URL=https://your-backend.onrender.com/api`
4. Deploy!

---

## 📞 College Information

```
ಶ್ರೀ ಲಕ್ಷ್ಮೀನರಸಿಂಹಸ್ವಾಮಿ ಕಲಾ ಮತ್ತು ವಾಣಿಜ್ಯ ಪ.ಪೂ. ಕಾಲೇಜು
Sri Lakshminarasimhaswamy Arts & Commerce PU College

Principal: Sri Rangaswamy J
Phone: 9341112393
Village: Horakeredevarapura
Taluk: Holalkere
District: Chitradurga
State: Karnataka
Pincode: 577557
```

---

*Built with ❤️ for digital education in Karnataka*
