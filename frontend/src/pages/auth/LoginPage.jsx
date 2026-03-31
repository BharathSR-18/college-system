import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { FaEye, FaEyeSlash, FaGraduationCap } from 'react-icons/fa';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'staff' || user.role === 'other_staff') navigate('/staff');
      else if (user.role === 'student') navigate('/student');
      else if (user.role === 'parent') navigate('/parent');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const demoLogins = [
    { role: 'Admin', email: 'principal@slnpucollege.edu.in', password: 'Admin@1234', color: 'bg-red-100 text-red-800 border-red-200' },
    { role: 'Staff', email: 'nagaraj@slnpucollege.edu.in', password: 'Staff@1234', color: 'bg-blue-100 text-blue-800 border-blue-200' },
    { role: 'Student', email: 'priya@student.in', password: 'Student@1234', color: 'bg-green-100 text-green-800 border-green-200' },
    { role: 'Parent', email: 'parent@slnpucollege.edu.in', password: 'Parent@1234', color: 'bg-purple-100 text-purple-800 border-purple-200' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-college-navy via-blue-900 to-blue-800 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/">
            <div className="w-20 h-20 bg-college-gold rounded-full flex items-center justify-center text-college-navy text-3xl font-bold mx-auto mb-3 shadow-xl">SLN</div>
          </Link>
          <h1 className="text-white text-2xl font-bold">SLN College Portal</h1>
          <p className="text-blue-300 text-sm mt-1 font-kannada">ಡಿಜಿಟಲ್ ಕ್ಯಾಂಪಸ್ ಲಾಗಿನ್</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <FaGraduationCap className="text-college-navy" /> Sign In to Your Account
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email Address</label>
              <input
                type="email" required className="input"
                placeholder="your@email.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'} required className="input pr-10"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                />
                <button type="button" className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPw(!showPw)}>
                  {showPw ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-college-navy text-white py-3 rounded-xl font-semibold hover:bg-blue-900 transition disabled:opacity-60 text-base mt-2">
              {loading ? <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span> Signing in...</span> : '🔐 Sign In'}
            </button>
          </form>

          {/* Demo Logins */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-3 font-medium uppercase tracking-wide">Quick Demo Access</p>
            <div className="grid grid-cols-2 gap-2">
              {demoLogins.map(d => (
                <button key={d.role} onClick={() => setForm({ email: d.email, password: d.password })}
                  className={`border rounded-lg px-3 py-2 text-xs font-semibold ${d.color} hover:opacity-80 transition text-left`}>
                  {d.role}
                  <div className="text-xs font-normal opacity-70 truncate">{d.email}</div>
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">Click to auto-fill, then Sign In</p>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-blue-300 text-sm hover:text-white transition">← Back to Homepage</Link>
        </div>
      </div>
    </div>
  );
}
