import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const StatCard = ({ icon, label, value, color, to }) => (
  <Link to={to || '#'} className={`card hover:shadow-md transition cursor-pointer border-l-4 ${color}`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500 mb-1">{label}</p>
        <p className="text-3xl font-bold text-gray-800">{value ?? <span className="text-gray-300 text-lg">...</span>}</p>
      </div>
      <div className="text-4xl">{icon}</div>
    </div>
  </Link>
);

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  useEffect(() => {
    api.get('/dashboard/admin').then(r => { setData(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const COLORS = ['#1e3a5f', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Good morning, Principal Rangaswamy Ji! 👋</h2>
          <p className="text-gray-500 text-sm">{today}</p>
        </div>
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-2 rounded-xl font-medium">
          🟢 System Active
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon="👨‍🎓" label="Total Students" value={data?.stats?.totalStudents} color="border-blue-500" to="/admin/students" />
        <StatCard icon="👨‍🏫" label="Total Staff" value={data?.stats?.totalStaff} color="border-green-500" to="/admin/staff" />
        <StatCard icon="✅" label="Present Today" value={data?.stats?.presentToday} color="border-teal-500" to="/admin/attendance" />
        <StatCard icon="❌" label="Absent Today" value={data?.stats?.absentToday} color="border-red-500" to="/admin/attendance" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Students by Class chart */}
        <div className="card lg:col-span-2">
          <h3 className="font-bold text-gray-800 mb-4">📊 Students by Class</h3>
          {data?.studentsByClass ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={data.studentsByClass.map(s => ({ class: s._id || 'Unknown', count: s.count }))}>
                <XAxis dataKey="class" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#1e3a5f" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="h-48 flex items-center justify-center text-gray-400">Loading chart...</div>}
        </div>

        {/* Attendance Pie */}
        <div className="card">
          <h3 className="font-bold text-gray-800 mb-4">📅 Today's Attendance</h3>
          {data?.stats ? (
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={[
                  { name: 'Present', value: data.stats.presentToday || 0 },
                  { name: 'Absent', value: data.stats.absentToday || 0 },
                ]} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {['#10b981', '#ef4444'].map((color, i) => <Cell key={i} fill={color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : <div className="h-44 flex items-center justify-center text-gray-400">No data</div>}
          <div className="flex justify-center gap-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500"></span>Present</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-500"></span>Absent</span>
          </div>
        </div>
      </div>

      {/* Recent Announcements + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">📢 Recent Announcements</h3>
            <Link to="/admin/announcements" className="text-sm text-blue-600 hover:underline">View all →</Link>
          </div>
          <div className="space-y-3">
            {loading ? <p className="text-gray-400 text-sm">Loading...</p> :
              data?.recentAnnouncements?.length > 0 ? data.recentAnnouncements.map(a => (
                <div key={a._id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-lg">{a.type === 'Exam' ? '📝' : a.type === 'Event' ? '🎉' : a.type === 'Holiday' ? '🏖️' : '📢'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-800 truncate">{a.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{new Date(a.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>
                </div>
              )) : <p className="text-gray-400 text-sm text-center py-4">No announcements yet</p>
            }
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="font-bold text-gray-800 mb-4">⚡ Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Add Student', icon: '👨‍🎓', to: '/admin/students', color: 'bg-blue-50 hover:bg-blue-100 text-blue-800 border-blue-200' },
              { label: 'Add Staff', icon: '👨‍🏫', to: '/admin/staff', color: 'bg-green-50 hover:bg-green-100 text-green-800 border-green-200' },
              { label: 'New Announcement', icon: '📢', to: '/admin/announcements', color: 'bg-orange-50 hover:bg-orange-100 text-orange-800 border-orange-200' },
              { label: 'Upload Gallery', icon: '🖼️', to: '/admin/gallery', color: 'bg-purple-50 hover:bg-purple-100 text-purple-800 border-purple-200' },
              { label: 'Publish Results', icon: '📊', to: '/admin/marks', color: 'bg-red-50 hover:bg-red-100 text-red-800 border-red-200' },
              { label: 'View Portions', icon: '📋', to: '/admin/portions', color: 'bg-teal-50 hover:bg-teal-100 text-teal-800 border-teal-200' },
            ].map(a => (
              <Link key={a.label} to={a.to}
                className={`border rounded-xl p-3 flex items-center gap-2 text-sm font-medium transition ${a.color}`}>
                <span className="text-xl">{a.icon}</span>
                <span>{a.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
