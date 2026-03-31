import { Link } from 'react-router-dom';
import { FaGraduationCap, FaMapMarkerAlt, FaPhone, FaBookOpen, FaUsers, FaChartBar, FaBell, FaMobile, FaBrain, FaCalendarCheck } from 'react-icons/fa';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header */}
      <header className="bg-college-navy text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-college-gold rounded-full flex items-center justify-center text-college-navy text-2xl font-bold shadow">SLN</div>
            <div>
              <div className="text-xs text-blue-200 font-kannada">ಶ್ರೀ ಲಕ್ಷ್ಮೀನರಸಿಂಹಸ್ವಾಮಿ ಕಲಾ ಮತ್ತು ವಾಣಿಜ್ಯ ಪ.ಪೂ. ಕಾಲೇಜು</div>
              <div className="text-sm font-semibold">Sri Lakshminarasimhaswamy Arts & Commerce PU College</div>
              <div className="text-xs text-blue-200">H.D. Pura, Holalkere, Chitradurga – 577557</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/gallery" className="text-sm text-blue-200 hover:text-white hidden sm:block">Gallery</Link>
            <Link to="/login" className="bg-college-gold text-college-navy font-bold px-5 py-2 rounded-lg hover:bg-yellow-400 transition text-sm">Login</Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-college-navy via-blue-900 to-blue-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-blue-200 px-4 py-1.5 rounded-full text-sm mb-6 border border-white/20">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Digital Campus Platform – Active
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Welcome to <span className="text-college-gold">SLN College</span>
            <br />Digital Campus
          </h1>
          <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
            ಕಲಾ ವಿಭಾಗದ ಸಂಪೂರ್ಣ ಡಿಜಿಟಲ್ ವ್ಯವಸ್ಥೆ – ಅಂಕಗಳು, ಹಾಜರಾತಿ, ಕಲಿಕೆ ಮತ್ತು AI ಸಹಾಯ
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="bg-college-gold text-college-navy font-bold px-8 py-3.5 rounded-xl hover:bg-yellow-400 transition text-base shadow-lg">
              🔐 Student / Staff Login
            </Link>
            <a href="#features" className="border border-white/30 text-white px-8 py-3.5 rounded-xl hover:bg-white/10 transition text-base">
              📖 Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <div className="bg-college-gold">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-6 justify-center text-college-navy text-sm font-semibold">
          <span className="flex items-center gap-2"><FaMapMarkerAlt /> Horakeredevarapura, Holalkere, Chitradurga</span>
          <span className="flex items-center gap-2"><FaPhone /> Principal: 9341112393</span>
          <span className="flex items-center gap-2"><FaGraduationCap /> Arts & Commerce PUC</span>
        </div>
      </div>

      {/* Features */}
      <section id="features" className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-college-navy mb-2">Complete Digital College Platform</h2>
          <p className="text-center text-gray-500 mb-12">Everything your college needs, accessible from mobile & web</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <FaUsers className="text-blue-600 text-2xl" />, title: 'Student & Staff Management', desc: 'Complete digital profiles, ID cards, and records stored permanently' },
              { icon: <FaCalendarCheck className="text-green-600 text-2xl" />, title: 'Smart Attendance', desc: 'Daily attendance with auto SMS alerts to parents for absent students' },
              { icon: <FaChartBar className="text-purple-600 text-2xl" />, title: 'Results & Marks', desc: 'Enter marks, generate report cards, publish results online' },
              { icon: <FaBookOpen className="text-orange-600 text-2xl" />, title: 'Arts Learning Hub', desc: 'Video lectures & PDF notes for History, Pol.Sci, Economics, Sociology, Geography' },
              { icon: <FaBrain className="text-pink-600 text-2xl" />, title: 'AI Study Assistant', desc: '24/7 AI chatbot for student queries, study planner & doubt support' },
              { icon: <FaBell className="text-red-600 text-2xl" />, title: 'Announcements & SMS', desc: 'Admin sends announcements to all students, staff & parents instantly' },
              { icon: <FaGraduationCap className="text-indigo-600 text-2xl" />, title: 'Online Exams', desc: 'MCQ & descriptive tests with timer, auto evaluation & results' },
              { icon: <FaUsers className="text-teal-600 text-2xl" />, title: 'Role-Based Dashboards', desc: 'Separate portals for Admin, Staff, Students, Parents & Other Staff' },
              { icon: <FaMobile className="text-yellow-600 text-2xl" />, title: 'PWA Mobile App', desc: 'Install on mobile like an app. Works offline. Fast loading.' },
            ].map((f, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition fade-in">
                <div className="mb-3">{f.icon}</div>
                <h3 className="font-bold text-gray-800 mb-1">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Arts Subjects */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-college-navy mb-2">Arts & Commerce Subjects</h2>
          <p className="text-gray-500 mb-8">Digital learning available for all PUC subjects</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['📜 History', '🏛️ Political Science', '📈 Economics', '👥 Sociology', '🗺️ Geography', '📝 Kannada', '🔤 English'].map(s => (
              <span key={s} className="bg-blue-50 text-blue-800 border border-blue-200 px-5 py-2.5 rounded-full font-medium text-sm">{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="py-14 px-4 bg-college-navy text-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 bg-college-gold rounded-full flex items-center justify-center text-college-navy text-3xl font-bold mx-auto mb-4">RJ</div>
          <h2 className="text-xl font-bold mb-1">Sri. Rangaswamy J</h2>
          <p className="text-blue-300 text-sm mb-4">Principal, SLN Arts & Commerce PU College</p>
          <p className="text-blue-100 text-base italic leading-relaxed">
            "We are committed to providing quality Arts education with modern digital tools. Our digital campus platform ensures that every student, parent, and staff member stays connected and informed at all times. Education is the foundation of a better tomorrow."
          </p>
          <p className="mt-4 text-blue-300 text-sm">📞 9341112393</p>
        </div>
      </section>

      {/* Location */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-college-navy mb-6">📍 Find Us</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="aspect-video rounded-lg overflow-hidden mb-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15566.0!2d76.185!3d14.043!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDAyJzM0LjgiTiA3NsKwMTEnMDYuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%" height="100%"
                style={{ border: 0 }} allowFullScreen="" loading="lazy"
                title="SLN College Location"
              ></iframe>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div><p className="text-gray-500">Village</p><p className="font-semibold">Horakeredevarapura</p></div>
              <div><p className="text-gray-500">Taluk</p><p className="font-semibold">Holalkere</p></div>
              <div><p className="text-gray-500">District</p><p className="font-semibold">Chitradurga</p></div>
              <div><p className="text-gray-500">Pincode</p><p className="font-semibold">577557</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-college-gold">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-college-navy mb-3">Ready to Get Started?</h2>
          <p className="text-yellow-900 mb-6">Login to access your digital campus portal</p>
          <Link to="/login" className="bg-college-navy text-white font-bold px-10 py-3.5 rounded-xl hover:bg-blue-900 transition text-base shadow-lg inline-block">
            Login to Your Portal →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center text-sm">
        <p className="font-semibold text-white mb-1">ಶ್ರೀ ಲಕ್ಷ್ಮೀನರಸಿಂಹಸ್ವಾಮಿ ಕಲಾ ಮತ್ತು ವಾಣಿಜ್ಯ ಪ.ಪೂ. ಕಾಲೇಜು</p>
        <p>Horakeredevarapura, Holalkere, Chitradurga, Karnataka – 577557</p>
        <p className="mt-1">Principal: Rangaswamy J | 📞 9341112393</p>
        <p className="mt-3 text-gray-600">© {new Date().getFullYear()} SLN College Digital Campus. All rights reserved.</p>
      </footer>
    </div>
  );
}
