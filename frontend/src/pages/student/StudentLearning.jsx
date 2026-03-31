import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const SUBJECTS = ['History', 'Political Science', 'Economics', 'Sociology', 'Geography', 'Kannada', 'English'];

export default function StudentLearning() {
  const { user } = useAuth();
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subjectFilter, setSubjectFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get('/learning', { params: { subject: subjectFilter, class: user?.class, type: typeFilter } })
      .then(r => setMaterials(r.data.materials || []))
      .finally(() => setLoading(false));
  }, [subjectFilter, typeFilter]);

  const handleView = (m) => {
    api.put(`/learning/${m._id}/view`).catch(() => {});
    setSelected(m);
  };

  const typeIcon = { Video: '🎥', PDF: '📄', Notes: '📝', Assignment: '📋', 'Question Paper': '📜' };
  const typeColors = { Video: 'bg-red-100 text-red-800', PDF: 'bg-blue-100 text-blue-800', Notes: 'bg-green-100 text-green-800', Assignment: 'bg-yellow-100 text-yellow-800', 'Question Paper': 'bg-purple-100 text-purple-800' };

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([^&\s]+)/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  };

  return (
    <div className="space-y-5 fade-in">
      <div>
        <h2 className="text-xl font-bold text-gray-800">📚 Study Materials</h2>
        <p className="text-sm text-gray-500">Video lectures, notes & PDFs for your Arts subjects</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {['', ...SUBJECTS].map(s => (
            <button key={s} onClick={() => setSubjectFilter(s)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition
                ${subjectFilter === s ? 'bg-college-navy text-white border-college-navy' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'}`}>
              {s || 'All Subjects'}
            </button>
          ))}
        </div>
        <select className="input w-auto text-sm" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
          <option value="">All Types</option>
          {['Video', 'PDF', 'Notes', 'Assignment', 'Question Paper'].map(t => <option key={t}>{t}</option>)}
        </select>
      </div>

      {loading ? <p className="text-center py-12 text-gray-400">Loading materials...</p> :
        materials.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-4xl mb-3">📚</p>
            <p className="text-gray-500">No materials available for this filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {materials.map(m => (
              <div key={m._id} className="card hover:shadow-md transition cursor-pointer" onClick={() => handleView(m)}>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{typeIcon[m.type] || '📄'}</span>
                  <div className="flex gap-1 flex-wrap justify-end">
                    <span className={`badge ${typeColors[m.type]}`}>{m.type}</span>
                    <span className="badge bg-gray-100 text-gray-700">{m.subject}</span>
                  </div>
                </div>
                <h3 className="font-semibold text-sm text-gray-800 mb-1">{m.title}</h3>
                {m.chapter && <p className="text-xs text-blue-600 mb-1">📖 {m.chapter}</p>}
                {m.description && <p className="text-xs text-gray-500 line-clamp-2 mb-2">{m.description}</p>}
                <div className="flex items-center justify-between mt-2">
                  <span className="badge bg-blue-50 text-blue-700">{m.class}</span>
                  <span className="text-xs text-gray-400">👁️ {m.views}</span>
                </div>
              </div>
            ))}
          </div>
        )}

      {/* Material Viewer Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b flex items-center justify-between sticky top-0 bg-white">
              <div>
                <h3 className="font-bold text-gray-800">{selected.title}</h3>
                <p className="text-sm text-gray-500">{selected.subject} · {selected.class}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-gray-400 text-2xl">✕</button>
            </div>
            <div className="p-5">
              {selected.chapter && <p className="text-sm text-blue-600 font-medium mb-3">📖 {selected.chapter}</p>}
              {selected.description && <p className="text-sm text-gray-600 mb-4">{selected.description}</p>}
              {selected.type === 'Video' && selected.youtubeUrl && (
                <div className="aspect-video rounded-xl overflow-hidden bg-black mb-4">
                  {getYouTubeEmbedUrl(selected.youtubeUrl) ? (
                    <iframe src={getYouTubeEmbedUrl(selected.youtubeUrl)} className="w-full h-full" allowFullScreen title={selected.title} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <a href={selected.youtubeUrl} target="_blank" rel="noreferrer"
                        className="text-white bg-red-600 px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition">
                        ▶ Watch on YouTube
                      </a>
                    </div>
                  )}
                </div>
              )}
              {selected.fileUrl && (
                <a href={selected.fileUrl} target="_blank" rel="noreferrer"
                  className="btn-primary inline-flex items-center gap-2">
                  📥 Download {selected.type}
                </a>
              )}
              {!selected.youtubeUrl && !selected.fileUrl && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                  <p className="text-sm text-yellow-800">📝 {selected.description || 'No content URL available for this material.'}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
