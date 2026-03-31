import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import Topbar from '../../components/common/Topbar';

const links = [
  { to: '/parent', end: true, icon: '🏠', label: 'Dashboard' },
  { to: '/parent/announcements', icon: '📢', label: 'Announcements' },
];

export default function ParentLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const titles = { '/parent': 'Parent Dashboard', '/parent/announcements': 'Announcements' };
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar links={links} open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Topbar onMenuClick={() => setOpen(true)} title={titles[pathname] || 'Parent Portal'} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
