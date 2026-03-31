import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import Topbar from '../../components/common/Topbar';

const links = [
  { to: '/student', end: true, icon: '🏠', label: 'Dashboard' },
  { to: '/student/attendance', icon: '📅', label: 'My Attendance' },
  { to: '/student/marks', icon: '📊', label: 'My Marks' },
  { to: '/student/learning', icon: '📚', label: 'Study Materials' },
  { to: '/student/exams', icon: '📝', label: 'Online Exams' },
  { to: '/student/ai', icon: '🤖', label: 'AI Assistant' },
  { to: '/student/chat', icon: '💬', label: 'Messages' },
  { to: '/student/announcements', icon: '📢', label: 'Announcements' },
  { to: '/student/profile', icon: '👤', label: 'My Profile' },
];

const pageTitles = {
  '/student': 'Student Dashboard', '/student/attendance': 'My Attendance',
  '/student/marks': 'My Marks & Results', '/student/learning': 'Study Materials',
  '/student/exams': 'Online Exams', '/student/ai': 'AI Study Assistant',
  '/student/chat': 'Messages', '/student/announcements': 'Announcements',
  '/student/profile': 'My Profile',
};

export default function StudentLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar links={links} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Topbar onMenuClick={() => setSidebarOpen(true)} title={pageTitles[pathname] || 'Student Portal'} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
