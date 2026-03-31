import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { FiPlus } from 'react-icons/fi';

const def = { subject:'History', class:'1st PUC', chapter:'', totalTopics:10, coveredTopics:0, notes:'' };

export default function StaffPortions() {
  const [portions, setPortions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(def);
  const [saving, setSaving] = useState(false);

  const fetch = () => api.get('/staff/portions/mine').then(r => setPortions(r.data.portions||[]));
  useEffect(() => { fetch(); }, []);

  const handleSubmit = async(e) => {
    e.preventDefault(); setSaving(true);
    try { await api.post('/staff/portion', form); toast.success('Portion updated'); setShowModal(false); fetch(); }
    catch(err){ toast.error('Failed'); } finally{ setSaving(false); }
  };

  return (
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <div><h2 className="text-xl font-bold text-gray-800">📋 My Syllabus Portions</h2></div>
        <button onClick={()=>{setForm(def);setShowModal(true);}} className="btn-primary flex items-center gap-2"><FiPlus/> Update Portion</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {portions.map(p => (
          <div key={p._id} className="card">
            <div className="flex items-center justify-between mb-2"><h3 className="font-semibold text-gray-800">{p.chapter}</h3><span className={`badge ${p.completionPercentage>=80?'bg-green-100 text-green-800':p.completionPercentage>=50?'bg-yellow-100 text-yellow-800':'bg-red-100 text-red-800'}`}>{p.completionPercentage}%</span></div>
            <p className="text-xs text-gray-500 mb-2">{p.subject} · {p.class}</p>
            <div className="w-full bg-gray-100 rounded-full h-2 mb-1"><div className="h-2 rounded-full bg-college-navy" style={{width:`${p.completionPercentage}%`}}></div></div>
            <p className="text-xs text-gray-400">{p.coveredTopics}/{p.totalTopics} topics</p>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b flex items-center justify-between"><h3 className="font-bold">Update Portion</h3><button onClick={()=>setShowModal(false)} className="text-gray-400 text-xl">✕</button></div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Subject</label><select className="input" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}>{['History','Political Science','Economics','Sociology','Geography','Kannada','English'].map(s=><option key={s}>{s}</option>)}</select></div>
                <div><label className="label">Class</label><select className="input" value={form.class} onChange={e=>setForm({...form,class:e.target.value})}><option>1st PUC</option><option>2nd PUC</option></select></div>
              </div>
              <div><label className="label">Chapter *</label><input required className="input" value={form.chapter} onChange={e=>setForm({...form,chapter:e.target.value})} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Total Topics</label><input type="number" className="input" value={form.totalTopics} onChange={e=>setForm({...form,totalTopics:e.target.value})} /></div>
                <div><label className="label">Covered Topics</label><input type="number" className="input" value={form.coveredTopics} onChange={e=>setForm({...form,coveredTopics:e.target.value})} /></div>
              </div>
              <div><label className="label">Notes</label><textarea className="input" rows={2} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} /></div>
              <div className="flex gap-3 justify-end"><button type="button" onClick={()=>setShowModal(false)} className="btn-secondary">Cancel</button><button type="submit" disabled={saving} className="btn-primary">{saving?'Saving...':'Update'}</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
