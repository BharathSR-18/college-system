import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const EXAMS = ['FA1','FA2','SA1','SA2','Annual'];
const SUBJECTS = ['History','Political Science','Economics','Sociology','Geography','Kannada','English'];

export default function StaffMarks() {
  const [students, setStudents] = useState([]);
  const [cls, setCls] = useState('1st PUC');
  const [exam, setExam] = useState('FA1');
  const [subject, setSubject] = useState('History');
  const [maxMarks, setMaxMarks] = useState(100);
  const [marks, setMarks] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { api.get('/students', { params: { class: cls } }).then(r => { setStudents(r.data.students||[]); setMarks({}); }); }, [cls]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const marksData = Object.entries(marks).map(([studentId, m]) => ({ studentId, exam, subject, class: cls, maxMarks: Number(maxMarks), marksObtained: Number(m), academicYear: '2024-25' })).filter(m => m.marksObtained >= 0);
      await api.post('/marks/enter', { marksData });
      toast.success(`${marksData.length} marks saved`);
    } catch(err){ toast.error('Failed'); } finally{ setSaving(false); }
  };

  return (
    <div className="space-y-5 fade-in">
      <div><h2 className="text-xl font-bold text-gray-800">📊 Enter Marks</h2></div>
      <div className="card flex flex-wrap gap-4 items-end">
        <div><label className="label">Class</label><select className="input w-auto" value={cls} onChange={e=>setCls(e.target.value)}><option>1st PUC</option><option>2nd PUC</option></select></div>
        <div><label className="label">Exam</label><select className="input w-auto" value={exam} onChange={e=>setExam(e.target.value)}>{EXAMS.map(e=><option key={e}>{e}</option>)}</select></div>
        <div><label className="label">Subject</label><select className="input w-auto" value={subject} onChange={e=>setSubject(e.target.value)}>{SUBJECTS.map(s=><option key={s}>{s}</option>)}</select></div>
        <div><label className="label">Max Marks</label><input type="number" className="input w-24" value={maxMarks} onChange={e=>setMaxMarks(e.target.value)} /></div>
      </div>
      <div className="card overflow-hidden p-0">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-semibold">{cls} – {exam} – {subject}</h3>
          <button onClick={handleSave} disabled={saving} className="btn-primary text-sm py-2">{saving?'Saving...':'💾 Save'}</button>
        </div>
        <div className="divide-y divide-gray-50">
          {students.map((s,i) => (
            <div key={s._id} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50">
              <span className="text-xs text-gray-400 w-5">{i+1}</span>
              <div className="w-8 h-8 rounded-full bg-college-navy text-white flex items-center justify-center text-sm font-bold">{s.name.charAt(0)}</div>
              <div className="flex-1"><p className="text-sm font-medium">{s.name}</p><p className="text-xs text-gray-400">{s.studentId}</p></div>
              <input type="number" min="0" max={maxMarks} placeholder="–" className="input w-20 text-center text-sm" value={marks[s._id]??''} onChange={e=>setMarks({...marks,[s._id]:e.target.value})} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
