import { useState, useRef, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { FiSend } from 'react-icons/fi';

const QUICK_QUESTIONS = [
  'Study plan for History',
  'Exam tips for Political Science',
  'How to improve attendance?',
  'Economics demand and supply',
  'Geography physical features',
  'Sociology caste system',
  'College contact information',
  'How to prepare for final exams?'
];

export default function StudentAIChat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: `ನಮಸ್ಕಾರ ${user?.name}! 👋\n\nI'm your **AI Study Assistant** for SLN College! I can help you with:\n\n📚 **Study tips** for all Arts subjects\n📅 **Study schedules** and time management\n📝 **Exam preparation** strategies\n🏫 **College information**\n\nAsk me anything — I'm here to help you succeed! 🎓`
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [studyPlan, setStudyPlan] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    const userMsg = { id: Date.now(), role: 'user', content: msg };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);
    try {
      const res = await api.post('/ai/chat', { message: msg });
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: res.data.response }]);
    } catch {
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: '❌ Sorry, I couldn\'t connect. Please try again.' }]);
    } finally { setLoading(false); }
  };

  const generateStudyPlan = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/study-planner', { subjects: user?.subjects, hoursPerDay: 4 });
      setStudyPlan(res.data.plan);
    } catch { } finally { setLoading(false); }
  };

  const formatMessage = (text) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} className="font-bold text-gray-800">{line.replace(/\*\*/g, '')}</p>;
      }
      if (line.match(/^\*\*(.*?)\*\*/)) {
        const parts = line.split(/\*\*(.*?)\*\*/);
        return <p key={i}>{parts.map((p, j) => j % 2 === 1 ? <strong key={j}>{p}</strong> : p)}</p>;
      }
      return <p key={i}>{line}</p>;
    });
  };

  return (
    <div className="flex flex-col h-full fade-in" style={{ height: 'calc(100vh - 130px)' }}>
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-4 mb-4 text-white">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">🤖</div>
          <div>
            <h2 className="font-bold text-lg">AI Study Assistant</h2>
            <p className="text-purple-200 text-sm">Available 24/7 for your study needs</p>
          </div>
          <button onClick={generateStudyPlan} className="ml-auto bg-white/20 hover:bg-white/30 text-white text-xs px-3 py-1.5 rounded-lg transition">
            📅 Generate Study Plan
          </button>
        </div>
      </div>

      {/* Study Plan Modal */}
      {studyPlan && (
        <div className="card mb-4 bg-indigo-50 border border-indigo-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-indigo-800">📅 Your Personalized Study Plan</h3>
            <button onClick={() => setStudyPlan(null)} className="text-indigo-400 hover:text-indigo-600">✕</button>
          </div>
          <div className="space-y-2 text-sm">
            {studyPlan.dailySchedule?.map((s, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-indigo-600 font-medium w-36 flex-shrink-0 text-xs">{s.time}</span>
                <span className="text-gray-700">{s.activity}</span>
              </div>
            ))}
          </div>
          {studyPlan.tips && (
            <div className="mt-3 pt-3 border-t border-indigo-200">
              <p className="font-semibold text-indigo-800 text-sm mb-1">💡 Tips:</p>
              {studyPlan.tips.map((t, i) => <p key={i} className="text-xs text-indigo-700">• {t}</p>)}
            </div>
          )}
        </div>
      )}

      {/* Quick Questions */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
        {QUICK_QUESTIONS.map((q, i) => (
          <button key={i} onClick={() => sendMessage(q)}
            className="flex-shrink-0 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs text-gray-600 hover:border-purple-400 hover:text-purple-700 transition whitespace-nowrap">
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-3">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-1
              ${msg.role === 'user'
                ? 'bg-college-navy text-white rounded-br-sm'
                : 'bg-white text-gray-700 border border-gray-100 shadow-sm rounded-bl-sm'}`}>
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-purple-500 text-xs">🤖</span>
                  <span className="text-xs text-purple-600 font-medium">AI Assistant</span>
                </div>
              )}
              {formatMessage(msg.content)}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-100 rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => <span key={i} className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }}></span>)}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex gap-3 items-end">
        <div className="flex-1 relative">
          <textarea
            className="input resize-none pr-12"
            rows={2}
            placeholder="Ask me anything about your studies... (History, Exams, Schedule, etc.)"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
          />
        </div>
        <button onClick={() => sendMessage()} disabled={!input.trim() || loading}
          className="w-11 h-11 bg-college-navy text-white rounded-xl flex items-center justify-center hover:bg-blue-900 transition disabled:opacity-50 flex-shrink-0">
          <FiSend />
        </button>
      </div>
    </div>
  );
}
