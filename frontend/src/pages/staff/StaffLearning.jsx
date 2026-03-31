import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const def = { title:'', subject:'History', class:'1st PUC', type:'Video', youtubeUrl:'', description:'', chapter:'' };

export default function StaffLearning() {
  const [materials, setMaterials] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(def);
  const [saving, setSaving] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState('');

  const fetch = () => api.get('/learning', { params: { subject: subjectFilter } }).then(r => setMaterials(r.data.materials||[]));
  useEffect(() => { fetch(); }, [subjectFilter]);

  const handleSubmit = async(e) => {
    e.preventDefault(); setSaving(true);
    try {
      await api.post('/learning', form);
      toast.success('Material added!');
      setShowModal(false); setForm(def); fetch();
    } catch(err){ toast.error('Failed'); } finally{ setSaving(false); }
  };

  const typeIcon = { Video:'🎥', PDF:'📄', Notes:'📝', Assignment:'📋', 'Question Paper':'📜' };

  return (
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <div><h2 className="text-xl font-bold text-gray-800">📚 Learning Materials</h2><p className="text-sm text-gray-500">Upload videos, PDFs and notes for students</p></div>
        <button onClick={()=>{setForm(def);setShowModal(true);}} className="btn-primary flex items-center gap-2"><FiPlus/> Add Material</button>
      </div>
      <div className="flex gap-3">
        <select className="input w-40" value={subjectFilter} onChange={e=>setSubjectFilter(e.target.value)}>
          <option value="">All Subjects</option>
          {['History','Political Science','Economics','Sociology','Geography','Kannada','English'].map(s=><option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {materials.map(m => (
          <div key={m._id} className="card hover:shadow-md transition">
            <div className="flex items-start justify-between mb-2">
              <span className="text-2xl">{typeIcon[m.type]||'📄'}</span>
              <div className="flex gap-1">
                <span className="badge bg-blue-100 text-blue-800">{m.subject}</span>
                <span className="badge bg-gray-100 text-gray-700">{m.class}</span>
              </div>
            </div>
            <h3 className="font-semibold text-sm text-gray-800 mb-1">{m.title}</h3>
            {m.chapter && <p className="text-xs text-gray-500 mb-1">{m.chapter}</p>}
            {m.description && <p className="text-xs text-gray-400 line-clamp-2">{m.description}</p>}
            {m.youtubeUrl && <a href={m.youtubeUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline mt-2 block">▶ Watch Video</a>}
            <p className="text-xs text-gray-400 mt-2">👁️ {m.views} views</p>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex items-center justify-between sticky top-0 bg-white">
              <h3 className="font-bold text-lg">📚 Add Learning Material</h3>
              <button onClick={()=>setShowModal(false)} className="text-gray-400 text-xl">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div><label className="label">Title *</label><input required className="input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Subject</label>
                  <select className="input" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}>
                    {['History','Political Science','Economics','Sociology','Geography','Kannada','English','Other'].map(s=><option key={s}>{s}</option>)}
                  </select>
                </div>
                <div><label className="label">Class</label>
                  <select className="input" value={form.class} onChange={e=>setForm({...form,class:e.target.value})}>
                    <option>1st PUC</option><option>2nd PUC</option><option>Both</option>
                  </select>
                </div>
                <div><label className="label">Type</label>
                  <select className="input" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                    {['Video','PDF','Notes','Assignment','Question Paper'].map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div><label className="label">Chapter</label><input className="input" value={form.chapter} onChange={e=>setForm({...form,chapter:e.target.value})} /></div>
              </div>
              {form.type==='Video' && <div><label className="label">YouTube URL</label><input type="url" className="input" placeholder="https://youtube.com/watch?v=..." value={form.youtubeUrl} onChange={e=>setForm({...form,youtubeUrl:e.target.value})} /></div>}
              <div><label className="label">Description</label><textarea className="input" rows={3} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></div>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={()=>setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary">{saving?'Saving...':'Add Material'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
