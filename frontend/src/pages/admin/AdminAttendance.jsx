import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function AdminAttendance() {
  const [students, setStudents] = useState([]);
  const [cls, setCls] = useState('1st PUC');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get('/students', { params: { class: cls } })
      .then(r => {
        setStudents(r.data.students || []);
        const init = {};
        r.data.students.forEach(s => init[s._id] = 'Present');
        setAttendance(init);
      }).finally(() => setLoading(false));
  }, [cls]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const attendanceData = Object.entries(attendance).map(([studentId, status]) => ({ studentId, status }));
      await api.post('/attendance/mark', { date, attendanceData, subject: 'General' });
      toast.success('Attendance saved! SMS alerts sent for absences.');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const presentCount = Object.values(attendance).filter(v => v === 'Present').length;
  const absentCount = Object.values(attendance).filter(v => v === 'Absent').length;

  const setAll = (status) => {
    const updated = {};
    students.forEach(s => updated[s._id] = status);
    setAttendance(updated);
  };

  return (
    <div className="space-y-5 fade-in">
      <div>
        <h2 className="text-xl font-bold text-gray-800">📅 Attendance Management</h2>
        <p className="text-sm text-gray-500">Mark daily attendance and send auto SMS alerts</p>
      </div>

      {/* Controls */}
      <div className="card flex flex-wrap gap-4 items-end">
        <div>
          <label className="label">Date</label>
          <input type="date" className="input w-auto" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div>
          <label className="label">Class</label>
          <select className="input w-auto" value={cls} onChange={e => setCls(e.target.value)}>
            <option value="1st PUC">1st PUC</option>
            <option value="2nd PUC">2nd PUC</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setAll('Present')} className="px-3 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200">All Present</button>
          <button onClick={() => setAll('Absent')} className="px-3 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200">All Absent</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card border-l-4 border-blue-500 text-center py-3"><p className="text-2xl font-bold text-gray-800">{students.length}</p><p className="text-xs text-gray-500">Total</p></div>
        <div className="card border-l-4 border-green-500 text-center py-3"><p className="text-2xl font-bold text-green-600">{presentCount}</p><p className="text-xs text-gray-500">Present</p></div>
        <div className="card border-l-4 border-red-500 text-center py-3"><p className="text-2xl font-bold text-red-600">{absentCount}</p><p className="text-xs text-gray-500">Absent</p></div>
      </div>

      {/* Attendance Table */}
      <div className="card overflow-hidden p-0">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">{cls} – {new Date(date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</h3>
          <button onClick={handleSave} disabled={saving || loading} className="btn-primary text-sm py-2">
            {saving ? 'Saving...' : '💾 Save Attendance'}
          </button>
        </div>
        {loading ? <p className="text-center py-12 text-gray-400">Loading students...</p> :
          <div className="divide-y divide-gray-50">
            {students.map((s, i) => (
              <div key={s._id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 w-6">{i + 1}</span>
                  <div className="w-8 h-8 bg-college-navy text-white rounded-full flex items-center justify-center text-sm font-bold">{s.name.charAt(0)}</div>
                  <div>
                    <p className="font-medium text-sm text-gray-800">{s.name}</p>
                    <p className="text-xs text-gray-400">{s.studentId}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {['Present', 'Absent', 'Late'].map(status => (
                    <button key={status} onClick={() => setAttendance({ ...attendance, [s._id]: status })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition
                        ${attendance[s._id] === status
                          ? status === 'Present' ? 'bg-green-500 text-white border-green-500'
                          : status === 'Absent' ? 'bg-red-500 text-white border-red-500'
                          : 'bg-yellow-500 text-white border-yellow-500'
                          : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}>
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        }
      </div>
    </div>
  );
}
