import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function StaffDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => { api.get('/dashboard/staff').then(r => setData(r.data)).catch(() => {}); }, []);

  return (
    <div className="space-y-6 fade-in">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Welcome, {user?.name}! 👋</h2>
        <p className="text-gray-500 text-sm">{user?.designation} | {user?.subjectsTeaching?.join(', ')}</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon:'👨‍🎓', label:'Total Students', value: data?.stats?.myStudents, color:'border-blue-500', to:'/staff/attendance' },
          { icon:'📅', label:'Mark Attendance', value:'Today', color:'border-green-500', to:'/staff/attendance' },
          { icon:'📊', label:'Enter Marks', value:'Marks', color:'border-purple-500', to:'/staff/marks' },
          { icon:'📚', label:'Add Material', value:'Learning', color:'border-orange-500', to:'/staff/learning' },
        ].map(s => (
          <Link key={s.label} to={s.to} className={`card hover:shadow-md transition border-l-4 ${s.color}`}>
            <div className="text-3xl mb-2">{s.icon}</div>
            <p className="text-lg font-bold text-gray-800">{s.value ?? '–'}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </Link>
        ))}
      </div>
      <div className="card">
        <h3 className="font-bold text-gray-800 mb-4">⚡ Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label:'Mark Attendance', icon:'📅', to:'/staff/attendance', color:'bg-green-50 text-green-800 border-green-200' },
            { label:'Enter Marks', icon:'📊', to:'/staff/marks', color:'bg-purple-50 text-purple-800 border-purple-200' },
            { label:'Upload Material', icon:'📚', to:'/staff/learning', color:'bg-orange-50 text-orange-800 border-orange-200' },
            { label:'Update Portions', icon:'📋', to:'/staff/portions', color:'bg-blue-50 text-blue-800 border-blue-200' },
            { label:'Create Exam', icon:'📝', to:'/staff/exams', color:'bg-red-50 text-red-800 border-red-200' },
            { label:'Messages', icon:'💬', to:'/staff/chat', color:'bg-teal-50 text-teal-800 border-teal-200' },
          ].map(a => (
            <Link key={a.label} to={a.to} className={`border rounded-xl p-3 flex items-center gap-2 text-sm font-medium transition hover:shadow-sm ${a.color}`}>
              <span className="text-xl">{a.icon}</span><span>{a.label}</span>
            </Link>
          ))}
        </div>
      </div>
      {data?.announcements?.length > 0 && (
        <div className="card">
          <h3 className="font-bold text-gray-800 mb-3">📢 Recent Announcements</h3>
          <div className="space-y-2">
            {data.announcements.map(a => (
              <div key={a._id} className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
                <span>📢</span>
                <div><p className="text-sm font-medium text-gray-800">{a.title}</p><p className="text-xs text-gray-400">{new Date(a.createdAt).toLocaleDateString('en-IN')}</p></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
