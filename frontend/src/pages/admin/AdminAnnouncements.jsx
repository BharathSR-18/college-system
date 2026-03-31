import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { FiPlus, FiTrash2, FiBell } from 'react-icons/fi';

const defaultForm = { title: '', content: '', type: 'General', targetAudience: ['all'], priority: 'Medium', sendSMS: false };

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);

  const fetch = () => { api.get('/announcements/all').then(r => setAnnouncements(r.data.announcements || [])).finally(() => setLoading(false)); };
  useEffect(() => { fetch(); }, []);

  const toggleAudience = (a) => setForm(f => ({ ...f, targetAudience: f.targetAudience.includes(a) ? f.targetAudience.filter(x => x !== a) : [...f.targetAudience, a] }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      await api.post('/announcements', form);
      toast.success(`Announcement created${form.sendSMS ? ' & SMS sent!' : '!'}`);
      setShowModal(false); setForm(defaultForm); fetch();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this announcement?')) return;
    await api.delete(`/announcements/${id}`);
    toast.success('Deleted'); fetch();
  };

  const typeColors = { General: 'bg-gray-100 text-gray-700', Exam: 'bg-yellow-100 text-yellow-800', Event: 'bg-green-100 text-green-800', Holiday: 'bg-blue-100 text-blue-800', Result: 'bg-purple-100 text-purple-800', Urgent: 'bg-red-100 text-red-800' };
  const typeIcons = { General: '📢', Exam: '📝', Event: '🎉', Holiday: '🏖️', Result: '📊', Urgent: '🚨' };

  return (
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">📢 Announcements</h2>
          <p className="text-sm text-gray-500">Send to students, staff & parents</p>
        </div>
        <button onClick={() => { setShowModal(true); setForm(defaultForm); }} className="btn-primary flex items-center gap-2">
          <FiPlus /> New Announcement
        </button>
      </div>

      <div className="space-y-3">
        {loading ? <p className="text-center text-gray-400 py-12">Loading...</p> :
          announcements.length === 0 ? <div className="card text-center py-12 text-gray-400"><FiBell size={32} className="mx-auto mb-2 opacity-30" /><p>No announcements yet</p></div> :
          announcements.map(a => (
            <div key={a._id} className="card hover:shadow-md transition">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <span className="text-2xl mt-0.5">{typeIcons[a.type] || '📢'}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-800">{a.title}</h3>
                      <span className={`badge ${typeColors[a.type]}`}>{a.type}</span>
                      {a.priority === 'Urgent' && <span className="badge bg-red-100 text-red-700">🚨 Urgent</span>}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{a.content}</p>
                    <div className="flex flex-wrap gap-2 items-center text-xs text-gray-400">
                      <span>👤 {a.postedBy?.name || 'Admin'}</span>
                      <span>📅 {new Date(a.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      <span>👥 {a.targetAudience?.join(', ')}</span>
                      {a.smsSent && <span className="text-green-600">✅ SMS Sent</span>}
                    </div>
                  </div>
                </div>
                <button onClick={() => handleDelete(a._id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg flex-shrink-0"><FiTrash2 size={16} /></button>
              </div>
            </div>
          ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex items-center justify-between sticky top-0 bg-white">
              <h3 className="font-bold text-lg">📢 Create Announcement</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 text-xl">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="label">Title *</label>
                <input required className="input" placeholder="Announcement title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label className="label">Content *</label>
                <textarea required className="input" rows={4} placeholder="Detailed announcement..." value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Type</label>
                  <select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    {['General','Exam','Event','Holiday','Result','Urgent'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Priority</label>
                  <select className="input" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                    {['Low','Medium','High','Urgent'].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Send To</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {['all','students','staff','parents','other_staff','1st PUC','2nd PUC'].map(a => (
                    <button type="button" key={a} onClick={() => toggleAudience(a)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition
                        ${form.targetAudience.includes(a) ? 'bg-college-navy text-white border-college-navy' : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'}`}>
                      {a}
                    </button>
                  ))}
                </div>
              </div>
              <label className="flex items-center gap-3 cursor-pointer p-3 bg-green-50 rounded-xl border border-green-200">
                <input type="checkbox" checked={form.sendSMS} onChange={e => setForm({ ...form, sendSMS: e.target.checked })} className="w-4 h-4 rounded" />
                <div>
                  <p className="text-sm font-semibold text-green-800">📱 Send SMS Alert</p>
                  <p className="text-xs text-green-600">Sends SMS to all selected recipients' phone numbers</p>
                </div>
              </label>
              <div className="flex gap-3 justify-end pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Sending...' : '📢 Post Announcement'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
