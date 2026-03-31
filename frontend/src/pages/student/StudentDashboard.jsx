import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => { api.get('/dashboard/student').then(r => setData(r.data)).catch(()=>{}); }, []);

  const att = data?.attendance || {};

  return (
    <div className="space-y-6 fade-in">
      <div className="bg-gradient-to-r from-college-navy to-blue-800 rounded-2xl p-5 text-white">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">{user?.name?.charAt(0)}</div>
          <div>
            <h2 className="text-xl font-bold">{user?.name}</h2>
            <p className="text-blue-200 text-sm">{user?.studentId} | {user?.class}</p>
            <p className="text-blue-200 text-sm">{user?.subjects?.slice(0,3).join(', ')}...</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Link to="/student/attendance" className="card border-l-4 border-green-500 hover:shadow-md transition">
          <div className="text-3xl mb-2">📅</div>
          <p className="text-2xl font-bold text-green-600">{att.percentage ?? '–'}%</p>
          <p className="text-xs text-gray-500">This Month Attendance</p>
        </Link>
        <Link to="/student/marks" className="card border-l-4 border-blue-500 hover:shadow-md transition">
          <div className="text-3xl mb-2">📊</div>
          <p className="text-2xl font-bold text-blue-600">{data?.recentMarks?.length ?? '–'}</p>
          <p className="text-xs text-gray-500">Results Available</p>
        </Link>
        <Link to="/student/learning" className="card border-l-4 border-orange-500 hover:shadow-md transition">
          <div className="text-3xl mb-2">📚</div>
          <p className="text-2xl font-bold text-orange-600">Study</p>
          <p className="text-xs text-gray-500">Materials Available</p>
        </Link>
        <Link to="/student/ai" className="card border-l-4 border-purple-500 hover:shadow-md transition">
          <div className="text-3xl mb-2">🤖</div>
          <p className="text-2xl font-bold text-purple-600">AI</p>
          <p className="text-xs text-gray-500">24/7 AI Assistant</p>
        </Link>
      </div>

      {att.total > 0 && (
        <div className="card">
          <h3 className="font-bold text-gray-800 mb-3">📅 Attendance This Month</h3>
          <div className="flex items-center gap-4 mb-3">
            <div className="flex-1 bg-gray-100 rounded-full h-3">
              <div className={`h-3 rounded-full ${att.percentage>=75?'bg-green-500':att.percentage>=50?'bg-yellow-500':'bg-red-500'}`} style={{width:`${att.percentage}%`}}></div>
            </div>
            <span className={`text-sm font-bold ${att.percentage>=75?'text-green-600':att.percentage>=50?'text-yellow-600':'text-red-600'}`}>{att.percentage}%</span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center text-sm">
            <div className="bg-green-50 rounded-xl p-3"><p className="text-xl font-bold text-green-600">{att.present}</p><p className="text-xs text-gray-500">Present</p></div>
            <div className="bg-red-50 rounded-xl p-3"><p className="text-xl font-bold text-red-600">{att.absent}</p><p className="text-xs text-gray-500">Absent</p></div>
            <div className="bg-gray-50 rounded-xl p-3"><p className="text-xl font-bold text-gray-600">{att.total}</p><p className="text-xs text-gray-500">Total Days</p></div>
          </div>
          {att.percentage < 75 && <div className="mt-3 bg-red-50 border border-red-200 rounded-xl p-3"><p className="text-sm text-red-700">⚠️ Your attendance is below 75%. Please attend regularly to be eligible for exams.</p></div>}
        </div>
      )}

      {data?.announcements?.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-3"><h3 className="font-bold text-gray-800">📢 Latest Announcements</h3><Link to="/student/announcements" className="text-xs text-blue-600 hover:underline">View all</Link></div>
          <div className="space-y-2">
            {data.announcements.map(a => (
              <div key={a._id} className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <span className="text-xl">📢</span>
                <div><p className="font-medium text-sm text-gray-800">{a.title}</p><p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{a.content}</p><p className="text-xs text-gray-400 mt-1">{new Date(a.createdAt).toLocaleDateString('en-IN')}</p></div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        <h3 className="font-bold text-gray-800 mb-3">⚡ Quick Access</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            {icon:'📚',label:'Study Videos',to:'/student/learning'},
            {icon:'📝',label:'Take Exam',to:'/student/exams'},
            {icon:'🤖',label:'Ask AI',to:'/student/ai'},
          ].map(a => (
            <Link key={a.label} to={a.to} className="bg-gray-50 hover:bg-gray-100 rounded-xl p-4 text-center transition border border-gray-100">
              <div className="text-2xl mb-1">{a.icon}</div>
              <p className="text-xs font-medium text-gray-700">{a.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
