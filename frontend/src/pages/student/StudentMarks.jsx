import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function StudentMarks() {
  const { user } = useAuth();
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/marks/student/${user._id}`).then(r => setMarks(r.data.marks||[])).finally(()=>setLoading(false));
  }, []);

  const grouped = marks.reduce((acc, m) => { if(!acc[m.exam]) acc[m.exam]=[]; acc[m.exam].push(m); return acc; }, {});
  const gradeColors = {'A+':'bg-green-100 text-green-800','A':'bg-green-50 text-green-700','B+':'bg-blue-100 text-blue-800','B':'bg-blue-50 text-blue-700','C':'bg-yellow-100 text-yellow-800','D':'bg-orange-100 text-orange-800','F':'bg-red-100 text-red-800'};

  return (
    <div className="space-y-6 fade-in">
      <div><h2 className="text-xl font-bold text-gray-800">📊 My Marks & Results</h2><p className="text-sm text-gray-500">Your published exam results</p></div>
      {loading ? <p className="text-center py-12 text-gray-400">Loading...</p> :
        marks.length===0 ? <div className="card text-center py-12"><p className="text-gray-400">No results published yet</p></div> :
        Object.entries(grouped).map(([exam, examMarks]) => (
          <div key={exam} className="card">
            <h3 className="font-bold text-gray-800 mb-4">📝 {exam}</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-100">
                <thead className="bg-gray-50"><tr>{['Subject','Marks','Max Marks','%','Grade'].map(h=><th key={h} className="table-header">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {examMarks.map(m=>(
                    <tr key={m._id} className="hover:bg-gray-50">
                      <td className="table-cell font-medium">{m.subject}</td>
                      <td className="table-cell text-center">{m.marksObtained}</td>
                      <td className="table-cell text-center text-gray-400">{m.maxMarks}</td>
                      <td className="table-cell text-center font-semibold">{Math.round((m.marksObtained/m.maxMarks)*100)}%</td>
                      <td className="table-cell"><span className={`badge ${gradeColors[m.grade]||'bg-gray-100'}`}>{m.grade}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))
      }
    </div>
  );
}
