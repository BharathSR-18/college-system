import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import Topbar from '../../components/common/Topbar';

const links = [
  { to: '/staff', end: true, icon: '🏠', label: 'Dashboard' },
  { to: '/staff/attendance', icon: '📅', label: 'Mark Attendance' },
  { to: '/staff/marks', icon: '📊', label: 'Enter Marks' },
  { to: '/staff/exams', icon: '📝', label: 'Exams' },
  { to: '/staff/learning', icon: '📚', label: 'Learning Materials' },
  { to: '/staff/portions', icon: '📋', label: 'Portion Tracker' },
  { to: '/staff/chat', icon: '💬', label: 'Messages' },
  { to: '/staff/announcements', icon: '📢', label: 'Announcements' },
];

const pageTitles = {
  '/staff': 'Staff Dashboard', '/staff/attendance': 'Mark Attendance',
  '/staff/marks': 'Enter Marks', '/staff/exams': 'Exams',
  '/staff/learning': 'Learning Materials', '/staff/portions': 'Portion Tracker',
  '/staff/chat': 'Messages', '/staff/announcements': 'Announcements',
};

export default function StaffLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar links={links} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Topbar onMenuClick={() => setSidebarOpen(true)} title={pageTitles[pathname] || 'Staff Portal'} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
