import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { FiImage } from 'react-icons/fi';

export default function GalleryPage() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState('');

  useEffect(() => {
    api.get('/gallery', { params: { category } }).then(r => setAlbums(r.data.albums || [])).finally(() => setLoading(false));
  }, [category]);

  const categoryColors = { Cultural: 'bg-purple-100 text-purple-800', Sports: 'bg-green-100 text-green-800', Academic: 'bg-blue-100 text-blue-800', 'Annual Day': 'bg-yellow-100 text-yellow-800', Farewell: 'bg-pink-100 text-pink-800', Other: 'bg-gray-100 text-gray-700' };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-college-navy text-white py-4 px-4 shadow">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-college-gold rounded-full flex items-center justify-center text-college-navy font-bold">SLN</div>
            <div>
              <p className="font-semibold text-sm">SLN College</p>
              <p className="text-xs text-blue-300">Event Gallery</p>
            </div>
          </Link>
          <Link to="/login" className="bg-college-gold text-college-navy font-bold px-4 py-2 rounded-lg text-sm hover:bg-yellow-400 transition">Login</Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">🖼️ College Event Gallery</h1>
        <p className="text-gray-500 mb-6">Memories from our college events and celebrations</p>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
          {['', 'Cultural', 'Sports', 'Academic', 'Annual Day', 'Farewell', 'Other'].map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition
                ${category === c ? 'bg-college-navy text-white border-college-navy' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'}`}>
              {c || '🏫 All Events'}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20"><div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>
        ) : albums.length === 0 ? (
          <div className="text-center py-20">
            <FiImage size={56} className="mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 text-lg font-medium">No albums yet</p>
            <p className="text-gray-400 text-sm mt-1">Event photos will appear here once uploaded by admin</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {albums.map(album => (
              <div key={album._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition cursor-pointer group" onClick={() => setSelected(album)}>
                <div className="aspect-video bg-gray-100 overflow-hidden">
                  {album.images?.[0] ? (
                    <img src={album.images[0].url} alt={album.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300"><FiImage size={40} /></div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-1">{album.title}</h3>
                  {album.description && <p className="text-sm text-gray-500 line-clamp-2 mb-2">{album.description}</p>}
                  <div className="flex items-center justify-between">
                    <span className={`badge ${categoryColors[album.category]}`}>{album.category}</span>
                    <div className="text-xs text-gray-400">
                      <span>🖼️ {album.images?.length || 0} photos</span>
                      <span className="mx-2">·</span>
                      <span>{new Date(album.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selected && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-5 border-b sticky top-0 bg-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">{selected.title}</h3>
                <p className="text-sm text-gray-500">{selected.category} · {new Date(selected.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-700 text-2xl leading-none">✕</button>
            </div>
            <div className="p-5">
              {selected.description && <p className="text-gray-600 mb-4">{selected.description}</p>}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {selected.images?.map((img, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                    <img src={img.url} alt={img.caption || `Photo ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition duration-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
