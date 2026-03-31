import { FiMenu, FiBell } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export default function Topbar({ onMenuClick, title }) {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [showNotif, setShowNotif] = useState(false);

  useEffect(() => {
    api.get('/announcements').then(r => setAnnouncements(r.data.announcements?.slice(0, 5) || [])).catch(() => {});
  }, []);

  const announcePath = `/${user?.role === 'other_staff' ? 'staff' : user?.role}/announcements`;

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden text-gray-600 hover:text-gray-900 p-1">
          <FiMenu size={22} />
        </button>
        <h1 className="text-base font-semibold text-gray-800">{title || 'Dashboard'}</h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications */}
        <div className="relative">
          <button onClick={() => setShowNotif(!showNotif)}
            className="relative text-gray-500 hover:text-gray-800 p-2 rounded-lg hover:bg-gray-100">
            <FiBell size={20} />
            {announcements.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {announcements.length}
              </span>
            )}
          </button>
          {showNotif && (
            <div className="absolute right-0 top-12 w-80 bg-white shadow-xl rounded-xl border border-gray-100 z-50">
              <div className="p-3 border-b border-gray-100">
                <p className="font-semibold text-sm text-gray-800">📢 Announcements</p>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {announcements.length === 0 ? (
                  <p className="p-4 text-sm text-gray-500 text-center">No announcements</p>
                ) : announcements.map(a => (
                  <div key={a._id} className="p-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                    <p className="font-medium text-sm text-gray-800 truncate">{a.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{a.content}</p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(a.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>
                ))}
              </div>
              <div className="p-2 border-t border-gray-100">
                <Link to={announcePath} onClick={() => setShowNotif(false)}
                  className="block text-center text-xs text-blue-600 hover:underline p-1">
                  View all announcements →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-college-navy rounded-full flex items-center justify-center text-white text-sm font-bold">
            {user?.name?.charAt(0)}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-800 leading-tight">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role?.replace('_', ' ')}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
