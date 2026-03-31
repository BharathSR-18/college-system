import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { FiPlus, FiTrash2, FiImage } from 'react-icons/fi';

export default function AdminGallery() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', eventDate: '', category: 'Cultural' });
  const [files, setFiles] = useState([]);
  const [saving, setSaving] = useState(false);
  const [selected, setSelected] = useState(null);

  const fetchAlbums = () => { api.get('/gallery/all').then(r => setAlbums(r.data.albums || [])).finally(() => setLoading(false)); };
  useEffect(() => { fetchAlbums(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!files.length) return toast.error('Please select at least one image');
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      files.forEach(f => fd.append('images', f));
      await api.post('/gallery', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Album created!');
      setShowModal(false);
      setFiles([]);
      setForm({ title: '', description: '', eventDate: '', category: 'Cultural' });
      fetchAlbums();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to upload'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this album?')) return;
    await api.delete(`/gallery/${id}`);
    toast.success('Album deleted');
    fetchAlbums();
  };

  const categoryColors = { Cultural: 'bg-purple-100 text-purple-800', Sports: 'bg-green-100 text-green-800', Academic: 'bg-blue-100 text-blue-800', 'Annual Day': 'bg-yellow-100 text-yellow-800', Farewell: 'bg-pink-100 text-pink-800', Other: 'bg-gray-100 text-gray-700' };

  return (
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">🖼️ Event Gallery</h2>
          <p className="text-sm text-gray-500">Upload photos from college events (Admin only)</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <FiPlus /> Create Album
        </button>
      </div>

      {loading ? <p className="text-center text-gray-400 py-12">Loading...</p> :
        albums.length === 0 ? (
          <div className="card text-center py-16">
            <FiImage size={48} className="mx-auto mb-3 text-gray-300" />
            <p className="text-gray-500 font-medium">No event albums yet</p>
            <p className="text-gray-400 text-sm">Create your first album to showcase college events</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {albums.map(album => (
              <div key={album._id} className="card hover:shadow-md transition cursor-pointer" onClick={() => setSelected(album)}>
                <div className="aspect-video bg-gray-100 rounded-lg mb-3 overflow-hidden">
                  {album.images?.[0] ? (
                    <img src={album.images[0].url} alt={album.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <FiImage size={32} />
                    </div>
                  )}
                </div>
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-800 truncate">{album.title}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">📅 {new Date(album.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`badge ${categoryColors[album.category]}`}>{album.category}</span>
                      <span className="text-xs text-gray-400">🖼️ {album.images?.length || 0} photos</span>
                    </div>
                  </div>
                  <button onClick={e => { e.stopPropagation(); handleDelete(album._id); }} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg ml-2">
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      {/* Album Viewer Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b flex items-center justify-between sticky top-0 bg-white">
              <div>
                <h3 className="font-bold text-lg">{selected.title}</h3>
                <p className="text-sm text-gray-500">{selected.category} | {new Date(selected.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-gray-400 text-xl">✕</button>
            </div>
            <div className="p-5">
              {selected.description && <p className="text-gray-600 mb-4">{selected.description}</p>}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {selected.images?.map((img, i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                    <img src={img.url} alt={img.caption || `Photo ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition duration-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Album Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex items-center justify-between sticky top-0 bg-white">
              <h3 className="font-bold text-lg">🖼️ Create Event Album</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 text-xl">✕</button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="label">Event Title *</label>
                <input required className="input" placeholder="e.g. Annual Sports Day 2025" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Event Date *</label>
                  <input required type="date" className="input" value={form.eventDate} onChange={e => setForm({ ...form, eventDate: e.target.value })} />
                </div>
                <div>
                  <label className="label">Category</label>
                  <select className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    {['Cultural','Sports','Academic','Annual Day','Farewell','Other'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Description</label>
                <textarea className="input" rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <div>
                <label className="label">Photos * (Max 20, 5MB each)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition cursor-pointer" onClick={() => document.getElementById('gallery-upload').click()}>
                  <FiImage size={32} className="mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-500">Click to select images</p>
                  <p className="text-xs text-gray-400 mt-1">JPG, PNG supported</p>
                </div>
                <input id="gallery-upload" type="file" multiple accept="image/*" className="hidden" onChange={e => setFiles(Array.from(e.target.files))} />
                {files.length > 0 && (
                  <p className="text-sm text-green-600 mt-2 font-medium">✅ {files.length} photo(s) selected</p>
                )}
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Uploading...' : '🖼️ Create Album'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
