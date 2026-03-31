import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/auth/LoginPage';

// Admin Pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminStudents from './pages/admin/AdminStudents';
import AdminStaff from './pages/admin/AdminStaff';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';
import AdminGallery from './pages/admin/AdminGallery';
import AdminAttendance from './pages/admin/AdminAttendance';
import AdminMarks from './pages/admin/AdminMarks';
import AdminExams from './pages/admin/AdminExams';
import AdminPortions from './pages/admin/AdminPortions';

// Staff Pages
import StaffLayout from './pages/staff/StaffLayout';
import StaffDashboard from './pages/staff/StaffDashboard';
import StaffAttendance from './pages/staff/StaffAttendance';
import StaffMarks from './pages/staff/StaffMarks';
import StaffLearning from './pages/staff/StaffLearning';
import StaffExams from './pages/staff/StaffExams';
import StaffPortions from './pages/staff/StaffPortions';

// Student Pages
import StudentLayout from './pages/student/StudentLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentAttendance from './pages/student/StudentAttendance';
import StudentMarks from './pages/student/StudentMarks';
import StudentLearning from './pages/student/StudentLearning';
import StudentExams from './pages/student/StudentExams';
import StudentChat from './pages/student/StudentChat';
import StudentAIChat from './pages/student/StudentAIChat';
import StudentProfile from './pages/student/StudentProfile';

// Parent Pages
import ParentLayout from './pages/parent/ParentLayout';
import ParentDashboard from './pages/parent/ParentDashboard';

// Shared
import ChatPage from './pages/shared/ChatPage';
import AnnouncementsPage from './pages/shared/AnnouncementsPage';
import GalleryPage from './pages/public/GalleryPage';
import NotFound from './pages/public/NotFound';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/unauthorized" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" toastOptions={{ duration: 3000, style: { borderRadius: '10px', fontFamily: 'Noto Sans, sans-serif' } }} />
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/gallery" element={<GalleryPage />} />

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="staff" element={<AdminStaff />} />
            <Route path="announcements" element={<AdminAnnouncements />} />
            <Route path="gallery" element={<AdminGallery />} />
            <Route path="attendance" element={<AdminAttendance />} />
            <Route path="marks" element={<AdminMarks />} />
            <Route path="exams" element={<AdminExams />} />
            <Route path="portions" element={<AdminPortions />} />
            <Route path="chat" element={<ChatPage />} />
          </Route>

          {/* Staff */}
          <Route path="/staff" element={<ProtectedRoute roles={['staff', 'other_staff']}><StaffLayout /></ProtectedRoute>}>
            <Route index element={<StaffDashboard />} />
            <Route path="attendance" element={<StaffAttendance />} />
            <Route path="marks" element={<StaffMarks />} />
            <Route path="learning" element={<StaffLearning />} />
            <Route path="exams" element={<StaffExams />} />
            <Route path="portions" element={<StaffPortions />} />
            <Route path="chat" element={<ChatPage />} />
            <Route path="announcements" element={<AnnouncementsPage />} />
          </Route>

          {/* Student */}
          <Route path="/student" element={<ProtectedRoute roles={['student']}><StudentLayout /></ProtectedRoute>}>
            <Route index element={<StudentDashboard />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="marks" element={<StudentMarks />} />
            <Route path="learning" element={<StudentLearning />} />
            <Route path="exams" element={<StudentExams />} />
            <Route path="chat" element={<StudentChat />} />
            <Route path="ai" element={<StudentAIChat />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="announcements" element={<AnnouncementsPage />} />
          </Route>

          {/* Parent */}
          <Route path="/parent" element={<ProtectedRoute roles={['parent']}><ParentLayout /></ProtectedRoute>}>
            <Route index element={<ParentDashboard />} />
            <Route path="announcements" element={<AnnouncementsPage />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
