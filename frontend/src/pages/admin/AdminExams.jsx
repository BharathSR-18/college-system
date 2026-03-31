import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const defQ = { question:'', type:'MCQ', options:['','','',''], correctAnswer:'', marks:1 };
const defForm = { title:'', subject:'History', class:'1st PUC', duration:60, totalMarks:50, startTime:'', endTime:'', instructions:'', questions:[] };

export default function AdminExams() {
  const [exams, setExams] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(defForm);
  const [saving, setSaving] = useState(false);

  const fetch = () => api.get('/exams').then(r => setExams(r.data.exams || []));
  useEffect(()=>{ fetch(); },[]);

  const addQ = () => setForm(f => ({ ...f, questions:[...f.questions,{...defQ,options:['','','','']}] }));
  const updateQ = (i,field,val) => setForm(f => { const qs=[...f.questions]; qs[i]={...qs[i],[field]:val}; return {...f,questions:qs}; });
  const updateOpt = (qi,oi,val) => setForm(f => { const qs=[...f.questions]; qs[qi].options[oi]=val; return {...f,questions:qs}; });
  const removeQ = (i) => setForm(f => ({ ...f, questions:f.questions.filter((_,idx)=>idx!==i) }));

  const handleSubmit = async(e) => {
    e.preventDefault(); setSaving(true);
    try {
      await api.post('/exams', form);
      toast.success('Exam created!');
      setShowModal(false); setForm(defForm); fetch();
    } catch(err){ toast.error(err.response?.data?.message||'Failed'); }
    finally{ setSaving(false); }
  };

  return (
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <div><h2 className="text-xl font-bold text-gray-800">📝 Online Exams</h2><p className="text-sm text-gray-500">Create MCQ & descriptive tests for students</p></div>
        <button onClick={()=>setShowModal(true)} className="btn-primary flex items-center gap-2"><FiPlus/> Create Exam</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {exams.map(ex => (
          <div key={ex._id} className="card hover:shadow-md transition">
            <div className="flex items-center justify-between mb-2">
              <span className="badge bg-blue-100 text-blue-800">{ex.class}</span>
              <span className="badge bg-green-100 text-green-800">{ex.subject}</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">{ex.title}</h3>
            <div className="text-xs text-gray-500 space-y-1">
              <p>⏱️ {ex.duration} mins | 📊 {ex.totalMarks} marks</p>
              <p>❓ {ex.questions?.length || 0} questions</p>
              <p>🗓️ {new Date(ex.startTime).toLocaleString('en-IN')}</p>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex items-center justify-between sticky top-0 bg-white">
              <h3 className="font-bold text-lg">📝 Create Exam</h3>
              <button onClick={()=>setShowModal(false)} className="text-gray-400 text-xl">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><label className="label">Title *</label><input required className="input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /></div>
                <div><label className="label">Subject</label>
                  <select className="input" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}>
                    {['History','Political Science','Economics','Sociology','Geography','Kannada','English'].map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
                <div><label className="label">Class</label>
                  <select className="input" value={form.class} onChange={e=>setForm({...form,class:e.target.value})}>
                    <option value="1st PUC">1st PUC</option><option value="2nd PUC">2nd PUC</option>
                  </select>
                </div>
                <div><label className="label">Duration (mins)</label><input type="number" className="input" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})} /></div>
                <div><label className="label">Total Marks</label><input type="number" className="input" value={form.totalMarks} onChange={e=>setForm({...form,totalMarks:e.target.value})} /></div>
                <div><label className="label">Start Time *</label><input required type="datetime-local" className="input" value={form.startTime} onChange={e=>setForm({...form,startTime:e.target.value})} /></div>
                <div><label className="label">End Time *</label><input required type="datetime-local" className="input" value={form.endTime} onChange={e=>setForm({...form,endTime:e.target.value})} /></div>
                <div className="col-span-2"><label className="label">Instructions</label><textarea className="input" rows={2} value={form.instructions} onChange={e=>setForm({...form,instructions:e.target.value})} /></div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-3"><h4 className="font-semibold">Questions ({form.questions.length})</h4><button type="button" onClick={addQ} className="btn-secondary text-xs py-1.5">+ Add Question</button></div>
                {form.questions.map((q,i)=>(
                  <div key={i} className="border border-gray-200 rounded-xl p-4 mb-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Q{i+1}</span>
                      <button type="button" onClick={()=>removeQ(i)} className="text-red-500 text-xs hover:underline"><FiTrash2/></button>
                    </div>
                    <input className="input text-sm" placeholder="Question text" value={q.question} onChange={e=>updateQ(i,'question',e.target.value)} />
                    <select className="input text-sm" value={q.type} onChange={e=>updateQ(i,'type',e.target.value)}>
                      <option>MCQ</option><option>True/False</option><option>Descriptive</option>
                    </select>
                    {(q.type==='MCQ') && q.options.map((opt,oi)=>(
                      <input key={oi} className="input text-sm" placeholder={`Option ${oi+1}`} value={opt} onChange={e=>updateOpt(i,oi,e.target.value)} />
                    ))}
                    {q.type!=='Descriptive' && <input className="input text-sm" placeholder="Correct Answer" value={q.correctAnswer} onChange={e=>updateQ(i,'correctAnswer',e.target.value)} />}
                    <input type="number" className="input text-sm" placeholder="Marks" value={q.marks} onChange={e=>updateQ(i,'marks',e.target.value)} />
                  </div>
                ))}
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button type="button" onClick={()=>setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary">{saving?'Creating...':'Create Exam'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
