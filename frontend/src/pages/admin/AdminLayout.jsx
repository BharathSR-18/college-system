import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import Topbar from '../../components/common/Topbar';

const links = [
  { to: '/admin', end: true, icon: '🏠', label: 'Dashboard' },
  { to: '/admin/students', icon: '👨‍🎓', label: 'Students' },
  { to: '/admin/staff', icon: '👨‍🏫', label: 'Staff' },
  { to: '/admin/attendance', icon: '📅', label: 'Attendance' },
  { to: '/admin/marks', icon: '📊', label: 'Marks & Results' },
  { to: '/admin/exams', icon: '📝', label: 'Online Exams' },
  { to: '/admin/portions', icon: '📋', label: 'Portion Tracker' },
  { to: '/admin/announcements', icon: '📢', label: 'Announcements' },
  { to: '/admin/gallery', icon: '🖼️', label: 'Event Gallery' },
  { to: '/admin/chat', icon: '💬', label: 'Messages' },
];

const pageTitles = {
  '/admin': 'Admin Dashboard',
  '/admin/students': 'Student Management',
  '/admin/staff': 'Staff Management',
  '/admin/attendance': 'Attendance Overview',
  '/admin/marks': 'Marks & Results',
  '/admin/exams': 'Online Exams',
  '/admin/portions': 'Portion Tracker',
  '/admin/announcements': 'Announcements',
  '/admin/gallery': 'Event Gallery',
  '/admin/chat': 'Messages',
};

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar links={links} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Topbar onMenuClick={() => setSidebarOpen(true)} title={pageTitles[pathname] || 'Admin Portal'} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
