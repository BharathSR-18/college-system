import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

const SUBJECTS = ['History', 'Political Science', 'Economics', 'Sociology', 'Geography', 'Kannada', 'English'];
const defaultForm = { name: '', email: '', phone: '', role: 'staff', designation: '', qualification: '', experience: '', subjectsTeaching: [], address: '' };

export default function AdminStaff() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchStaff = () => {
    api.get('/staff').then(r => setStaff(r.data.staff || [])).catch(() => toast.error('Failed to load')).finally(() => setLoading(false));
  };
  useEffect(() => { fetchStaff(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) {
        await api.put(`/staff/${editId}`, form);
        toast.success('Staff updated');
      } else {
        await api.post('/staff', form);
        toast.success('Staff added');
      }
      setShowModal(false);
      setForm(defaultForm);
      setEditId(null);
      fetchStaff();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const toggleSubject = (s) => setForm(f => ({ ...f, subjectsTeaching: f.subjectsTeaching.includes(s) ? f.subjectsTeaching.filter(x => x !== s) : [...f.subjectsTeaching, s] }));

  return (
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">👨‍🏫 Staff Management</h2>
          <p className="text-sm text-gray-500">{staff.length} staff members</p>
        </div>
        <button onClick={() => { setForm(defaultForm); setEditId(null); setShowModal(true); }} className="btn-primary flex items-center gap-2">
          <FiPlus /> Add Staff
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? <p className="text-gray-400 col-span-3 text-center py-12">Loading...</p> :
          staff.map(s => (
            <div key={s._id} className="card hover:shadow-md transition">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-college-navy text-white flex items-center justify-center text-xl font-bold">{s.name.charAt(0)}</div>
                  <div>
                    <p className="font-semibold text-gray-800">{s.name}</p>
                    <p className="text-xs text-gray-500">{s.staffId}</p>
                    <span className="badge bg-green-100 text-green-800 mt-1">{s.role === 'other_staff' ? 'Other Staff' : 'Lecturer'}</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { setForm({ ...s }); setEditId(s._id); setShowModal(true); }} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><FiEdit2 size={14} /></button>
                  <button onClick={async () => { if (confirm('Deactivate?')) { await api.delete(`/staff/${s._id}`); toast.success('Done'); fetchStaff(); } }} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"><FiTrash2 size={14} /></button>
                </div>
              </div>
              <div className="space-y-1 text-xs text-gray-600">
                <p>📧 {s.email}</p>
                <p>📞 {s.phone}</p>
                {s.designation && <p>💼 {s.designation}</p>}
                {s.qualification && <p>🎓 {s.qualification}</p>}
                {s.experience && <p>⏱️ {s.experience} years experience</p>}
              </div>
              {s.subjectsTeaching?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1">
                  {s.subjectsTeaching.map(sub => (
                    <span key={sub} className="badge bg-blue-50 text-blue-700">{sub}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex items-center justify-between sticky top-0 bg-white">
              <h3 className="font-bold text-lg">{editId ? 'Edit Staff' : 'Add Staff Member'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 text-xl">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><label className="label">Full Name *</label><input required className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                <div><label className="label">Email *</label><input required type="email" className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                <div><label className="label">Phone *</label><input required className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
                <div><label className="label">Role</label>
                  <select className="input" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                    <option value="staff">Lecturer / Staff</option>
                    <option value="other_staff">Other Staff</option>
                  </select>
                </div>
                <div><label className="label">Designation</label><input className="input" value={form.designation} onChange={e => setForm({ ...form, designation: e.target.value })} /></div>
                <div><label className="label">Qualification</label><input className="input" value={form.qualification} onChange={e => setForm({ ...form, qualification: e.target.value })} /></div>
                <div><label className="label">Experience (years)</label><input type="number" className="input" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} /></div>
              </div>
              {form.role === 'staff' && (
                <div>
                  <label className="label">Subjects Teaching</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {SUBJECTS.map(s => (
                      <button type="button" key={s} onClick={() => toggleSubject(s)}
                        className={`px-3 py-1 rounded-full text-xs font-medium border transition
                          ${(form.subjectsTeaching || []).includes(s) ? 'bg-college-navy text-white border-college-navy' : 'bg-white text-gray-600 border-gray-300'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex gap-3 justify-end pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Saving...' : editId ? 'Update' : 'Add Staff'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
