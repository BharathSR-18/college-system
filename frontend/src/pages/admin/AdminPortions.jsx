import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminPortions() {
  const [portions, setPortions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/staff/portions/all').then(r => setPortions(r.data.portions || [])).finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5 fade-in">
      <div><h2 className="text-xl font-bold text-gray-800">📋 Syllabus Portion Tracker</h2><p className="text-sm text-gray-500">Monitor staff's subject completion progress</p></div>
      {loading ? <p className="text-center py-12 text-gray-400">Loading...</p> :
        portions.length === 0 ? <div className="card text-center py-12 text-gray-400">No portion updates yet</div> :
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {portions.map(p => (
            <div key={p._id} className="card hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-800">{p.chapter}</h3>
                  <p className="text-xs text-gray-500">{p.staff?.name} · {p.subject} · {p.class}</p>
                </div>
                <span className={`badge ${p.completionPercentage >= 80 ? 'bg-green-100 text-green-800' : p.completionPercentage >= 50 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{p.completionPercentage}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                <div className={`h-2 rounded-full transition-all ${p.completionPercentage >= 80 ? 'bg-green-500' : p.completionPercentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{width:`${p.completionPercentage}%`}}></div>
              </div>
              <p className="text-xs text-gray-400">{p.coveredTopics}/{p.totalTopics} topics covered</p>
              {p.notes && <p className="text-xs text-gray-500 mt-2 italic">"{p.notes}"</p>}
              <p className="text-xs text-gray-400 mt-1">Updated: {new Date(p.lastUpdated).toLocaleDateString('en-IN')}</p>
            </div>
          ))}
        </div>
      }
    </div>
  );
}
