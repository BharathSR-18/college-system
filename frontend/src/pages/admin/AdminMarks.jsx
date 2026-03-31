import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const EXAMS = ['FA1', 'FA2', 'SA1', 'SA2', 'Annual'];
const SUBJECTS = ['History', 'Political Science', 'Economics', 'Sociology', 'Geography', 'Kannada', 'English'];
const YEAR = '2024-25';

export default function AdminMarks() {
  const [students, setStudents] = useState([]);
  const [cls, setCls] = useState('1st PUC');
  const [exam, setExam] = useState('FA1');
  const [subject, setSubject] = useState('History');
  const [maxMarks, setMaxMarks] = useState(100);
  const [marks, setMarks] = useState({});
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    api.get('/students', { params: { class: cls } }).then(r => {
      setStudents(r.data.students || []);
      setMarks({});
    });
  }, [cls]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const marksData = Object.entries(marks).map(([studentId, m]) => ({
        studentId, exam, subject, class: cls, maxMarks: Number(maxMarks),
        marksObtained: Number(m), academicYear: YEAR
      })).filter(m => m.marksObtained >= 0);
      await api.post('/marks/enter', { marksData });
      toast.success(`Marks saved for ${marksData.length} students`);
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handlePublish = async () => {
    if (!confirm(`Publish ${exam} results for ${cls}? Students will be able to see their marks.`)) return;
    setPublishing(true);
    try {
      await api.put('/marks/publish', { exam, class: cls, academicYear: YEAR });
      toast.success('Results published! Students can now view their marks.');
    } catch (err) { toast.error('Failed to publish'); }
    finally { setPublishing(false); }
  };

  return (
    <div className="space-y-5 fade-in">
      <div>
        <h2 className="text-xl font-bold text-gray-800">📊 Marks & Results</h2>
        <p className="text-sm text-gray-500">Enter marks and publish results for students</p>
      </div>

      {/* Controls */}
      <div className="card flex flex-wrap gap-4 items-end">
        <div><label className="label">Class</label>
          <select className="input w-auto" value={cls} onChange={e => setCls(e.target.value)}>
            <option value="1st PUC">1st PUC</option>
            <option value="2nd PUC">2nd PUC</option>
          </select>
        </div>
        <div><label className="label">Exam</label>
          <select className="input w-auto" value={exam} onChange={e => setExam(e.target.value)}>
            {EXAMS.map(e => <option key={e}>{e}</option>)}
          </select>
        </div>
        <div><label className="label">Subject</label>
          <select className="input w-auto" value={subject} onChange={e => setSubject(e.target.value)}>
            {SUBJECTS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div><label className="label">Max Marks</label>
          <input type="number" className="input w-24" value={maxMarks} onChange={e => setMaxMarks(e.target.value)} />
        </div>
      </div>

      {/* Marks Table */}
      <div className="card overflow-hidden p-0">
        <div className="p-4 border-b flex items-center justify-between flex-wrap gap-3">
          <h3 className="font-semibold text-gray-800">{cls} – {exam} – {subject} (Max: {maxMarks})</h3>
          <div className="flex gap-2">
            <button onClick={handlePublish} disabled={publishing} className="btn-secondary text-sm py-2">
              {publishing ? 'Publishing...' : '📤 Publish Results'}
            </button>
            <button onClick={handleSave} disabled={saving} className="btn-primary text-sm py-2">
              {saving ? 'Saving...' : '💾 Save Marks'}
            </button>
          </div>
        </div>
        <div className="divide-y divide-gray-50">
          {students.length === 0 ? <p className="text-center py-8 text-gray-400">No students in this class</p> :
            students.map((s, i) => {
              const m = marks[s._id] ?? '';
              const pct = m !== '' ? Math.round((Number(m) / maxMarks) * 100) : null;
              return (
                <div key={s._id} className="flex items-center gap-4 px-4 py-3 hover:bg-gray-50">
                  <span className="text-xs text-gray-400 w-6">{i + 1}</span>
                  <div className="w-8 h-8 bg-college-navy text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">{s.name.charAt(0)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{s.name}</p>
                    <p className="text-xs text-gray-400">{s.studentId}</p>
                  </div>
                  <input
                    type="number" min="0" max={maxMarks} placeholder="–"
                    className="input w-20 text-center text-sm"
                    value={m}
                    onChange={e => setMarks({ ...marks, [s._id]: e.target.value })}
                  />
                  {pct !== null && (
                    <div className="w-20 text-right">
                      <span className={`text-xs font-semibold ${pct >= 60 ? 'text-green-600' : pct >= 35 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {pct}%
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
