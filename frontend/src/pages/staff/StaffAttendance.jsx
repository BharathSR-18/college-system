import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function StaffAttendance() {
  const [students, setStudents] = useState([]);
  const [cls, setCls] = useState('1st PUC');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
  const [subject, setSubject] = useState('History');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/students', { params: { class: cls } }).then(r => {
      setStudents(r.data.students || []);
      const init = {}; r.data.students.forEach(s => init[s._id] = 'Present');
      setAttendance(init);
    });
  }, [cls]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const attendanceData = Object.entries(attendance).map(([studentId, status]) => ({ studentId, status }));
      await api.post('/attendance/mark', { date, attendanceData, subject });
      toast.success('Attendance saved! Absence SMS alerts sent to parents.');
    } catch (err) { toast.error('Failed to save'); }
    finally { setSaving(false); }
  };

  return (
    <div className="space-y-5 fade-in">
      <div><h2 className="text-xl font-bold text-gray-800">📅 Mark Attendance</h2><p className="text-sm text-gray-500">Mark and save today's attendance</p></div>
      <div className="card flex flex-wrap gap-4 items-end">
        <div><label className="label">Date</label><input type="date" className="input w-auto" value={date} onChange={e => setDate(e.target.value)} /></div>
        <div><label className="label">Class</label>
          <select className="input w-auto" value={cls} onChange={e => setCls(e.target.value)}>
            <option value="1st PUC">1st PUC</option><option value="2nd PUC">2nd PUC</option>
          </select>
        </div>
        <div><label className="label">Subject</label>
          <select className="input w-auto" value={subject} onChange={e => setSubject(e.target.value)}>
            {['History','Political Science','Economics','Sociology','Geography','Kannada','English','General'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="card overflow-hidden p-0">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-semibold">{cls} – {subject}</h3>
          <button onClick={handleSave} disabled={saving} className="btn-primary text-sm py-2">{saving ? 'Saving...' : '💾 Save'}</button>
        </div>
        <div className="divide-y divide-gray-50">
          {students.map((s, i) => (
            <div key={s._id} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50">
              <span className="text-xs text-gray-400 w-5">{i+1}</span>
              <div className="w-8 h-8 rounded-full bg-college-navy text-white flex items-center justify-center text-sm font-bold">{s.name.charAt(0)}</div>
              <div className="flex-1"><p className="text-sm font-medium">{s.name}</p><p className="text-xs text-gray-400">{s.studentId}</p></div>
              <div className="flex gap-2">
                {['Present','Absent','Late'].map(status => (
                  <button key={status} onClick={() => setAttendance({...attendance,[s._id]:status})}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition
                      ${attendance[s._id]===status ? (status==='Present'?'bg-green-500 text-white border-green-500':status==='Absent'?'bg-red-500 text-white border-red-500':'bg-yellow-500 text-white border-yellow-500') : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}>
                    {status}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
