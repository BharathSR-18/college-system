import { useEffect, useState } from 'react';
import api from '../../services/api';

const typeIcons = { General: '📢', Exam: '📝', Event: '🎉', Holiday: '🏖️', Result: '📊', Urgent: '🚨' };
const typeColors = { General: 'bg-gray-100 text-gray-700', Exam: 'bg-yellow-100 text-yellow-800', Event: 'bg-green-100 text-green-800', Holiday: 'bg-blue-100 text-blue-800', Result: 'bg-purple-100 text-purple-800', Urgent: 'bg-red-100 text-red-800' };
const priorityColors = { Low: 'text-gray-500', Medium: 'text-blue-600', High: 'text-orange-600', Urgent: 'text-red-600 font-bold' };

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    api.get('/announcements').then(r => setAnnouncements(r.data.announcements || [])).finally(() => setLoading(false));
  }, []);

  const filtered = typeFilter ? announcements.filter(a => a.type === typeFilter) : announcements;

  return (
    <div className="space-y-5 fade-in">
      <div>
        <h2 className="text-xl font-bold text-gray-800">📢 Announcements</h2>
        <p className="text-sm text-gray-500">Latest news and updates from college</p>
      </div>

      {/* Type filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {['', 'General', 'Exam', 'Event', 'Holiday', 'Result', 'Urgent'].map(t => (
          <button key={t} onClick={() => setTypeFilter(t)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition
              ${typeFilter === t ? 'bg-college-navy text-white border-college-navy' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'}`}>
            {t ? `${typeIcons[t]} ${t}` : 'All'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-5xl mb-3">📭</p>
          <p className="text-gray-500">No announcements found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(a => (
            <div key={a._id} className={`card hover:shadow-md transition border-l-4 ${a.priority === 'Urgent' ? 'border-red-500' : a.priority === 'High' ? 'border-orange-400' : 'border-blue-400'}`}>
              <div className="flex items-start gap-3 cursor-pointer" onClick={() => setExpanded(expanded === a._id ? null : a._id)}>
                <span className="text-2xl flex-shrink-0 mt-0.5">{typeIcons[a.type] || '📢'}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-800">{a.title}</h3>
                    <span className={`badge ${typeColors[a.type]}`}>{a.type}</span>
                    {a.priority !== 'Medium' && <span className={`text-xs ${priorityColors[a.priority]}`}>{a.priority === 'Urgent' ? '🚨 ' : ''}{a.priority}</span>}
                  </div>
                  <p className={`text-sm text-gray-600 ${expanded === a._id ? '' : 'line-clamp-2'}`}>{a.content}</p>
                  {expanded !== a._id && a.content.length > 150 && <button className="text-xs text-blue-600 hover:underline mt-1">Read more...</button>}
                </div>
                <span className="text-gray-400 text-sm flex-shrink-0">{expanded === a._id ? '▲' : '▼'}</span>
              </div>
              <div className="flex items-center gap-4 mt-2 pt-2 border-t border-gray-50 text-xs text-gray-400">
                <span>👤 {a.postedBy?.name || 'Admin'}</span>
                <span>📅 {new Date(a.createdAt).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                <span>👥 For: {a.targetAudience?.join(', ')}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
