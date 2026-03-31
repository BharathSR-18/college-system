import { useEffect, useState, useRef } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { FiSend, FiSearch } from 'react-icons/fi';

export default function ChatPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);
  const pollRef = useRef(null);

  useEffect(() => { api.get('/chat/users').then(r => setUsers(r.data.users || [])); }, []);

  useEffect(() => {
    if (!selected) return;
    const load = () => api.get(`/chat/messages/${selected._id}`).then(r => setMessages(r.data.messages || []));
    load();
    pollRef.current = setInterval(load, 5000);
    return () => clearInterval(pollRef.current);
  }, [selected]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    if (!input.trim() || !selected) return;
    setSending(true);
    try {
      const res = await api.post('/chat/send', { receiverId: selected._id, content: input });
      setMessages(p => [...p, res.data.message]);
      setInput('');
    } catch { } finally { setSending(false); }
  };

  const filteredUsers = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()));

  const isMyMsg = (m) => {
    const senderId = m.sender?._id || m.sender;
    return senderId?.toString() === user._id?.toString();
  };

  return (
    <div className="flex h-[calc(100vh-130px)] gap-4 fade-in">
      {/* Contacts sidebar */}
      <div className="w-72 card p-0 overflow-hidden flex-shrink-0 flex flex-col">
        <div className="p-3 border-b">
          <p className="font-semibold text-sm text-gray-700 mb-2">💬 Messages</p>
          <div className="relative">
            <FiSearch className="absolute left-2.5 top-2.5 text-gray-400" size={14} />
            <input className="input text-xs pl-8 py-2" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="overflow-y-auto flex-1">
          {filteredUsers.map(u => (
            <div key={u._id} onClick={() => setSelected(u)}
              className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-50 border-b border-gray-50 transition ${selected?._id === u._id ? 'bg-blue-50 border-l-2 border-l-blue-500' : ''}`}>
              <div className="w-10 h-10 rounded-full bg-college-navy text-white flex items-center justify-center text-sm font-bold flex-shrink-0">{u.name.charAt(0)}</div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{u.name}</p>
                <p className="text-xs text-gray-400 capitalize">{u.role?.replace('_', ' ')} {u.studentId ? `· ${u.studentId}` : u.staffId ? `· ${u.staffId}` : ''}</p>
              </div>
            </div>
          ))}
          {filteredUsers.length === 0 && <p className="text-center text-gray-400 text-sm py-8">No users found</p>}
        </div>
      </div>

      {/* Chat window */}
      <div className="flex-1 card p-0 overflow-hidden flex flex-col">
        {selected ? (
          <>
            <div className="p-3 border-b bg-gray-50 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-college-navy text-white flex items-center justify-center font-bold">{selected.name.charAt(0)}</div>
              <div>
                <p className="font-semibold text-sm">{selected.name}</p>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400"></span>
                  <p className="text-xs text-gray-500 capitalize">{selected.role?.replace('_', ' ')}</p>
                </div>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 && <p className="text-center text-gray-400 text-sm pt-8">No messages yet. Start the conversation!</p>}
              {messages.map(m => (
                <div key={m._id} className={`flex ${isMyMsg(m) ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl text-sm shadow-sm
                    ${isMyMsg(m) ? 'bg-college-navy text-white rounded-br-sm' : 'bg-white border border-gray-100 text-gray-700 rounded-bl-sm'}`}>
                    {!isMyMsg(m) && <p className="text-xs font-semibold text-blue-600 mb-1">{m.sender?.name || selected.name}</p>}
                    <p>{m.content}</p>
                    <p className={`text-xs mt-1 ${isMyMsg(m) ? 'text-blue-200' : 'text-gray-400'}`}>
                      {new Date(m.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                      {isMyMsg(m) && m.isRead && <span className="ml-1">✓✓</span>}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
            <div className="p-3 border-t bg-gray-50 flex gap-2 items-end">
              <textarea
                className="input flex-1 resize-none text-sm py-2"
                rows={2} placeholder="Type a message..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
              />
              <button onClick={send} disabled={sending || !input.trim()}
                className="w-10 h-10 bg-college-navy text-white rounded-xl flex items-center justify-center hover:bg-blue-900 transition disabled:opacity-50">
                <FiSend size={16} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <p className="text-5xl mb-3">💬</p>
              <p className="font-medium">Select someone to chat with</p>
              <p className="text-sm mt-1">Choose a contact from the left panel</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
