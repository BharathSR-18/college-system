import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function StudentExams() {
  const { user } = useAuth();
  const [exams, setExams] = useState([]);
  const [activeExam, setActiveExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => { api.get('/exams').then(r => setExams(r.data.exams||[])); }, []);

  useEffect(() => {
    if (!activeExam || timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft(p => { if(p<=1){ clearInterval(t); handleSubmit(); return 0; } return p-1; }), 1000);
    return () => clearInterval(t);
  }, [activeExam, timeLeft]);

  const startExam = async (exam) => {
    try {
      const res = await api.get(`/exams/${exam._id}`);
      setActiveExam(res.data.exam);
      setAnswers({});
      setTimeLeft(exam.duration * 60);
      setResult(null);
    } catch(err) {
      if (err.response?.data?.submission) { setResult(err.response.data.submission); toast.error('You have already attempted this exam'); }
      else toast.error(err.response?.data?.message || 'Cannot start exam');
    }
  };

  const handleSubmit = async () => {
    if (!activeExam) return;
    setSubmitting(true);
    try {
      const answersArr = Object.entries(answers).map(([qi, answer]) => ({ questionIndex: parseInt(qi), answer }));
      const res = await api.post(`/exams/${activeExam._id}/submit`, { answers: answersArr, startedAt: new Date(Date.now() - (activeExam.duration*60 - timeLeft)*1000) });
      setResult(res.data.submission);
      setActiveExam(null);
      toast.success('Exam submitted!');
    } catch(err) { toast.error(err.response?.data?.message || 'Submission failed'); }
    finally { setSubmitting(false); }
  };

  const fmtTime = (s) => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
  const now = new Date();

  if (result) return (
    <div className="space-y-5 fade-in">
      <div className="card text-center py-8">
        <div className="text-6xl mb-4">{result.percentage >= 60 ? '🎉' : '📚'}</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Exam Submitted!</h2>
        <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto mt-6">
          <div className="bg-blue-50 rounded-xl p-3"><p className="text-2xl font-bold text-blue-700">{result.marksObtained}</p><p className="text-xs text-gray-500">Marks</p></div>
          <div className="bg-green-50 rounded-xl p-3"><p className="text-2xl font-bold text-green-700">{result.percentage}%</p><p className="text-xs text-gray-500">Score</p></div>
          <div className={`rounded-xl p-3 ${result.grade==='F'?'bg-red-50':'bg-purple-50'}`}><p className={`text-2xl font-bold ${result.grade==='F'?'text-red-700':'text-purple-700'}`}>{result.grade}</p><p className="text-xs text-gray-500">Grade</p></div>
        </div>
        <button onClick={() => setResult(null)} className="btn-primary mt-6">← Back to Exams</button>
      </div>
    </div>
  );

  if (activeExam) return (
    <div className="space-y-4 fade-in">
      <div className="flex items-center justify-between card">
        <div><h2 className="font-bold text-gray-800">{activeExam.title}</h2><p className="text-sm text-gray-500">{activeExam.subject} | {activeExam.totalMarks} marks</p></div>
        <div className={`text-2xl font-bold font-mono ${timeLeft<300?'text-red-600 animate-pulse':'text-gray-800'}`}>{fmtTime(timeLeft)}</div>
      </div>
      {activeExam.instructions && <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-sm text-yellow-800">ℹ️ {activeExam.instructions}</div>}
      <div className="space-y-4">
        {activeExam.questions?.map((q, qi) => (
          <div key={qi} className="card">
            <p className="font-medium text-sm text-gray-800 mb-3"><span className="text-blue-600 font-bold">Q{qi+1}.</span> {q.question} <span className="text-xs text-gray-400">({q.marks} mark{q.marks>1?'s':''})</span></p>
            {q.type==='MCQ' && q.options?.map((opt, oi) => opt && (
              <label key={oi} className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer mb-1 transition ${answers[qi]===opt?'bg-blue-50 border border-blue-300':'hover:bg-gray-50'}`}>
                <input type="radio" name={`q${qi}`} value={opt} checked={answers[qi]===opt} onChange={() => setAnswers({...answers,[qi]:opt})} className="w-4 h-4" />
                <span className="text-sm">{opt}</span>
              </label>
            ))}
            {q.type==='True/False' && ['True','False'].map(opt => (
              <label key={opt} className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer mb-1 transition ${answers[qi]===opt?'bg-blue-50 border border-blue-300':'hover:bg-gray-50'}`}>
                <input type="radio" name={`q${qi}`} value={opt} checked={answers[qi]===opt} onChange={() => setAnswers({...answers,[qi]:opt})} className="w-4 h-4" />
                <span className="text-sm">{opt}</span>
              </label>
            ))}
            {q.type==='Descriptive' && <textarea className="input text-sm" rows={3} placeholder="Write your answer here..." value={answers[qi]||''} onChange={e => setAnswers({...answers,[qi]:e.target.value})} />}
          </div>
        ))}
      </div>
      <button onClick={handleSubmit} disabled={submitting} className="btn-primary w-full py-3 text-base">
        {submitting ? 'Submitting...' : '📤 Submit Exam'}
      </button>
    </div>
  );

  return (
    <div className="space-y-5 fade-in">
      <div><h2 className="text-xl font-bold text-gray-800">📝 Online Exams</h2><p className="text-sm text-gray-500">Take timed tests and view results</p></div>
      {exams.length===0 ? <div className="card text-center py-12 text-gray-400">No exams scheduled</div> :
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {exams.map(ex => {
            const started = new Date(ex.startTime) <= now;
            const ended = new Date(ex.endTime) <= now;
            return (
              <div key={ex._id} className="card hover:shadow-md transition">
                <div className="flex items-center justify-between mb-2">
                  <span className="badge bg-blue-100 text-blue-800">{ex.subject}</span>
                  <span className={`badge ${ended?'bg-gray-100 text-gray-600':started?'bg-green-100 text-green-700':'bg-yellow-100 text-yellow-700'}`}>{ended?'Ended':started?'Active':'Upcoming'}</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{ex.title}</h3>
                <div className="text-xs text-gray-500 space-y-1 mb-3">
                  <p>⏱️ {ex.duration} mins | 📊 {ex.totalMarks} marks | ❓ {ex.questions?.length||0} questions</p>
                  <p>🗓️ {new Date(ex.startTime).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</p>
                </div>
                <button onClick={() => startExam(ex)} disabled={!started||ended} className={`w-full py-2 rounded-lg text-sm font-semibold transition ${started&&!ended?'bg-college-navy text-white hover:bg-blue-900':'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
                  {ended?'Exam Ended':started?'▶ Start Exam':'⏳ Not Started Yet'}
                </button>
              </div>
            );
          })}
        </div>
      }
    </div>
  );
}
