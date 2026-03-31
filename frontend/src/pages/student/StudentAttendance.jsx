import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function StudentAttendance() {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState([]);
  const [stats, setStats] = useState({});
  const [month, setMonth] = useState(new Date().getMonth()+1);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    api.get(`/attendance/student/${user._id}`, { params: { month, year } })
      .then(r => { setAttendance(r.data.attendance||[]); setStats(r.data.stats||{}); });
  }, [month, year]);

  const statusColors = { Present:'text-green-600 bg-green-50', Absent:'text-red-600 bg-red-50', Late:'text-yellow-600 bg-yellow-50', Holiday:'text-blue-600 bg-blue-50' };

  return (
    <div className="space-y-5 fade-in">
      <div><h2 className="text-xl font-bold text-gray-800">📅 My Attendance</h2></div>
      <div className="grid grid-cols-4 gap-3">
        <div className="card text-center border-l-4 border-gray-300"><p className="text-2xl font-bold">{stats.total||0}</p><p className="text-xs text-gray-500">Total</p></div>
        <div className="card text-center border-l-4 border-green-500"><p className="text-2xl font-bold text-green-600">{stats.present||0}</p><p className="text-xs text-gray-500">Present</p></div>
        <div className="card text-center border-l-4 border-red-500"><p className="text-2xl font-bold text-red-600">{stats.absent||0}</p><p className="text-xs text-gray-500">Absent</p></div>
        <div className="card text-center border-l-4 border-blue-500"><p className="text-2xl font-bold text-blue-600">{stats.percentage||0}%</p><p className="text-xs text-gray-500">Percentage</p></div>
      </div>
      <div className="flex gap-3">
        <select className="input w-auto" value={month} onChange={e=>setMonth(e.target.value)}>
          {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((m,i)=><option key={i} value={i+1}>{m}</option>)}
        </select>
        <select className="input w-auto" value={year} onChange={e=>setYear(e.target.value)}>
          {[2024,2025,2026].map(y=><option key={y}>{y}</option>)}
        </select>
      </div>
      <div className="card overflow-hidden p-0">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50"><tr>{['Date','Subject','Status'].map(h=><th key={h} className="table-header">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-gray-50">
            {attendance.length===0?<tr><td colSpan={3} className="text-center py-8 text-gray-400">No records for this period</td></tr>:
              attendance.map(a=>(
                <tr key={a._id} className="hover:bg-gray-50">
                  <td className="table-cell font-medium">{new Date(a.date).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})}</td>
                  <td className="table-cell text-xs text-gray-500">{a.subject||'General'}</td>
                  <td className="table-cell"><span className={`badge ${statusColors[a.status]||'bg-gray-100 text-gray-600'}`}>{a.status}</span></td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
