import { useEffect, useState } from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export default function StaffExams() {
  const [exams, setExams] = useState([]);
  useEffect(() => { api.get('/exams').then(r => setExams(r.data.exams||[])); }, []);
  return (
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <div><h2 className="text-xl font-bold text-gray-800">📝 Exams</h2></div>
        <Link to="/admin/exams" className="btn-primary text-sm">Create Exam</Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {exams.map(ex => (
          <div key={ex._id} className="card">
            <div className="flex items-center justify-between mb-2"><span className="badge bg-blue-100 text-blue-800">{ex.class}</span><span className="badge bg-green-100 text-green-800">{ex.subject}</span></div>
            <h3 className="font-semibold text-gray-800 mb-1">{ex.title}</h3>
            <p className="text-xs text-gray-500">⏱️ {ex.duration} mins | 📊 {ex.totalMarks} marks</p>
            <p className="text-xs text-gray-500">❓ {ex.questions?.length||0} questions</p>
          </div>
        ))}
      </div>
    </div>
  );
}
