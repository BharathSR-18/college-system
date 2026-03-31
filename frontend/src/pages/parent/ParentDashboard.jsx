import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function ParentDashboard() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    api.get('/announcements').then(r => setAnnouncements((r.data.announcements || []).slice(0, 5))).catch(() => {});
  }, []);

  return (
    <div className="space-y-6 fade-in">
      <div className="bg-gradient-to-r from-college-navy to-blue-800 rounded-2xl p-5 text-white">
        <h2 className="text-xl font-bold mb-1">Welcome, {user?.name}! 👋</h2>
        <p className="text-blue-200 text-sm">Parent Portal – Stay updated with college announcements</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card border-l-4 border-blue-500">
          <div className="text-3xl mb-2">🏫</div>
          <h3 className="font-bold text-gray-800">Sri Lakshminarasimhaswamy College</h3>
          <p className="text-sm text-gray-600 mt-2">📍 Horakeredevarapura, Holalkere, Chitradurga – 577557</p>
          <p className="text-sm text-gray-600">👨‍💼 Principal: Rangaswamy J</p>
          <p className="text-sm text-gray-600">📞 9341112393</p>
        </div>
        <div className="card border-l-4 border-green-500">
          <div className="text-3xl mb-2">📢</div>
          <h3 className="font-bold text-gray-800">Stay Informed</h3>
          <p className="text-sm text-gray-500 mt-1">Check announcements for latest updates from college</p>
          <Link to="/parent/announcements" className="btn-primary mt-3 inline-block text-sm">View Announcements →</Link>
        </div>
      </div>
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">📢 Recent Announcements</h3>
          <Link to="/parent/announcements" className="text-sm text-blue-600 hover:underline">View all</Link>
        </div>
        {announcements.length === 0 ? <p className="text-center text-gray-400 py-6">No announcements</p> :
          <div className="space-y-3">{announcements.map(a => (
            <div key={a._id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <span className="text-xl">📢</span>
              <div>
                <p className="font-medium text-sm text-gray-800">{a.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{a.content}</p>
                <p className="text-xs text-gray-400 mt-1">{new Date(a.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              </div>
            </div>
          ))}</div>
        }
      </div>
      <div className="card bg-yellow-50 border border-yellow-200">
        <h3 className="font-semibold text-yellow-800 mb-2">📱 SMS Alerts Active</h3>
        <p className="text-sm text-yellow-700">You will receive automatic SMS alerts if your child is absent. For queries, contact Principal Rangaswamy J at <strong>9341112393</strong></p>
      </div>
    </div>
  );
}
