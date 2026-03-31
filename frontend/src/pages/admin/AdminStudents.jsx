import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiDownload } from 'react-icons/fi';

const SUBJECTS = ['History', 'Political Science', 'Economics', 'Sociology', 'Geography', 'Kannada', 'English'];

const defaultForm = {
  name: '', email: '', phone: '', parentName: '', parentPhone: '',
  class: '1st PUC', section: 'A', gender: 'Female', address: '',
  dateOfBirth: '', bloodGroup: '', admissionNo: '', admissionYear: new Date().getFullYear(),
  subjects: ['History', 'Political Science', 'Economics', 'Kannada', 'English']
};

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchStudents = () => {
    setLoading(true);
    api.get('/students', { params: { search, class: classFilter } })
      .then(r => setStudents(r.data.students || []))
      .catch(() => toast.error('Failed to load students'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchStudents(); }, [search, classFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) {
        await api.put(`/students/${editId}`, form);
        toast.success('Student updated');
      } else {
        await api.post('/students', form);
        toast.success('Student added successfully');
      }
      setShowModal(false);
      setForm(defaultForm);
      setEditId(null);
      fetchStudents();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally { setSaving(false); }
  };

  const handleEdit = (s) => {
    setForm({ ...s, dateOfBirth: s.dateOfBirth ? s.dateOfBirth.split('T')[0] : '' });
    setEditId(s._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Deactivate this student?')) return;
    await api.delete(`/students/${id}`);
    toast.success('Student deactivated');
    fetchStudents();
  };

  const toggleSubject = (sub) => {
    setForm(f => ({
      ...f,
      subjects: f.subjects.includes(sub) ? f.subjects.filter(s => s !== sub) : [...f.subjects, sub]
    }));
  };

  return (
    <div className="space-y-5 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-start">
        <div>
          <h2 className="text-xl font-bold text-gray-800">👨‍🎓 Student Management</h2>
          <p className="text-sm text-gray-500">Total: {students.length} students</p>
        </div>
        <button onClick={() => { setForm(defaultForm); setEditId(null); setShowModal(true); }}
          className="btn-primary flex items-center gap-2">
          <FiPlus /> Add Student
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
          <input className="input pl-9" placeholder="Search by name or ID..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input sm:w-40" value={classFilter} onChange={e => setClassFilter(e.target.value)}>
          <option value="">All Classes</option>
          <option value="1st PUC">1st PUC</option>
          <option value="2nd PUC">2nd PUC</option>
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50">
              <tr>
                {['Student ID', 'Name', 'Class', 'Phone', 'Parent Phone', 'Gender', 'Actions'].map(h => (
                  <th key={h} className="table-header">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={7} className="text-center py-12 text-gray-400">Loading...</td></tr>
              ) : students.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-12 text-gray-400">No students found</td></tr>
              ) : students.map(s => (
                <tr key={s._id} className="hover:bg-gray-50 transition">
                  <td className="table-cell font-mono text-xs text-blue-700 font-semibold">{s.studentId}</td>
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-college-navy text-white flex items-center justify-center text-sm font-bold">{s.name.charAt(0)}</div>
                      <div>
                        <p className="font-medium text-sm">{s.name}</p>
                        <p className="text-xs text-gray-400">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="table-cell"><span className="badge bg-blue-100 text-blue-800">{s.class}</span></td>
                  <td className="table-cell text-xs">{s.phone}</td>
                  <td className="table-cell text-xs">{s.parentPhone || '–'}</td>
                  <td className="table-cell">{s.gender || '–'}</td>
                  <td className="table-cell">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(s)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><FiEdit2 size={14} /></button>
                      <button onClick={() => handleDelete(s._id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"><FiTrash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white">
              <h3 className="font-bold text-lg">{editId ? '✏️ Edit Student' : '➕ Add New Student'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="label">Full Name *</label>
                  <input required className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="label">Email *</label>
                  <input required type="email" className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label className="label">Phone *</label>
                  <input required className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label className="label">Class *</label>
                  <select required className="input" value={form.class} onChange={e => setForm({ ...form, class: e.target.value })}>
                    <option value="1st PUC">1st PUC</option>
                    <option value="2nd PUC">2nd PUC</option>
                  </select>
                </div>
                <div>
                  <label className="label">Gender</label>
                  <select className="input" value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                    <option>Female</option><option>Male</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="label">Date of Birth</label>
                  <input type="date" className="input" value={form.dateOfBirth} onChange={e => setForm({ ...form, dateOfBirth: e.target.value })} />
                </div>
                <div>
                  <label className="label">Parent Name</label>
                  <input className="input" value={form.parentName} onChange={e => setForm({ ...form, parentName: e.target.value })} />
                </div>
                <div>
                  <label className="label">Parent Phone</label>
                  <input className="input" value={form.parentPhone} onChange={e => setForm({ ...form, parentPhone: e.target.value })} />
                </div>
                <div>
                  <label className="label">Admission No</label>
                  <input className="input" value={form.admissionNo} onChange={e => setForm({ ...form, admissionNo: e.target.value })} />
                </div>
                <div>
                  <label className="label">Blood Group</label>
                  <select className="input" value={form.bloodGroup} onChange={e => setForm({ ...form, bloodGroup: e.target.value })}>
                    <option value="">Select</option>
                    {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="label">Address</label>
                  <textarea className="input" rows={2} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
                </div>
                <div className="col-span-2">
                  <label className="label">Subjects</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {SUBJECTS.map(s => (
                      <button type="button" key={s}
                        onClick={() => toggleSubject(s)}
                        className={`px-3 py-1 rounded-full text-xs font-medium border transition
                          ${form.subjects.includes(s) ? 'bg-college-navy text-white border-college-navy' : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary">
                  {saving ? 'Saving...' : editId ? 'Update Student' : 'Add Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
