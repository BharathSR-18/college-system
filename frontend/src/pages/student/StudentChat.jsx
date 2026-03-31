import { useEffect, useState, useRef } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { FiSend } from 'react-icons/fi';

export default function StudentChat() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { api.get('/chat/users').then(r => setUsers(r.data.users||[])); }, []);
  useEffect(() => { if(selected) api.get(`/chat/messages/${selected._id}`).then(r => setMessages(r.data.messages||[])); }, [selected]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [messages]);

  const send = async () => {
    if (!input.trim() || !selected) return;
    setSending(true);
    try {
      const res = await api.post('/chat/send', { receiverId: selected._id, content: input });
      setMessages(p => [...p, res.data.message]);
      setInput('');
    } catch {}
    finally { setSending(false); }
  };

  return (
    <div className="flex h-[calc(100vh-130px)] gap-4 fade-in">
      <div className="w-64 card p-0 overflow-hidden flex-shrink-0">
        <div className="p-3 border-b bg-gray-50"><p className="font-semibold text-sm text-gray-700">Teachers & Staff</p></div>
        <div className="overflow-y-auto">
          {users.map(u => (
            <div key={u._id} onClick={() => setSelected(u)} className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-50 border-b border-gray-50 transition ${selected?._id===u._id?'bg-blue-50':''}`}>
              <div className="w-9 h-9 rounded-full bg-college-navy text-white flex items-center justify-center text-sm font-bold flex-shrink-0">{u.name.charAt(0)}</div>
              <div className="min-w-0"><p className="text-sm font-medium text-gray-800 truncate">{u.name}</p><p className="text-xs text-gray-400 capitalize">{u.role}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 flex flex-col card p-0 overflow-hidden">
        {selected ? (
          <>
            <div className="p-3 border-b bg-gray-50 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-college-navy text-white flex items-center justify-center font-bold">{selected.name.charAt(0)}</div>
              <div><p className="font-semibold text-sm">{selected.name}</p><p className="text-xs text-gray-400 capitalize">{selected.role}</p></div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map(m => (
                <div key={m._id} className={`flex ${m.sender===user._id||m.sender?._id===user._id?'justify-end':'justify-start'}`}>
                  <div className={`max-w-xs px-3 py-2 rounded-2xl text-sm ${m.sender===user._id||m.sender?._id===user._id?'bg-college-navy text-white rounded-br-sm':'bg-white border border-gray-100 text-gray-700 rounded-bl-sm'}`}>
                    {m.content}
                    <p className={`text-xs mt-1 ${m.sender===user._id||m.sender?._id===user._id?'text-blue-200':'text-gray-400'}`}>{new Date(m.createdAt).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</p>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
            <div className="p-3 border-t flex gap-2">
              <input className="input flex-1 text-sm" placeholder="Type a message..." value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} />
              <button onClick={send} disabled={sending||!input.trim()} className="w-10 h-10 bg-college-navy text-white rounded-xl flex items-center justify-center hover:bg-blue-900 transition disabled:opacity-50"><FiSend size={16}/></button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center"><p className="text-4xl mb-3">💬</p><p>Select a teacher to start chatting</p></div>
          </div>
        )}
      </div>
    </div>
  );
}
