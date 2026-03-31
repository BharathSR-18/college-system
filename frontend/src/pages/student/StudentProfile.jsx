import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function StudentProfile() {
  const { user } = useAuth();
  const [pw, setPw] = useState({ current:'', new_:'', confirm:'' });
  const [changing, setChanging] = useState(false);

  const handlePwChange = async(e) => {
    e.preventDefault();
    if(pw.new_!==pw.confirm) return toast.error('Passwords do not match');
    setChanging(true);
    try { await api.put('/auth/change-password',{ currentPassword:pw.current, newPassword:pw.new_ }); toast.success('Password changed'); setPw({current:'',new_:'',confirm:''}); }
    catch(err){ toast.error(err.response?.data?.message||'Failed'); } finally{ setChanging(false); }
  };

  return (
    <div className="space-y-5 fade-in max-w-2xl">
      <div><h2 className="text-xl font-bold text-gray-800">👤 My Profile</h2></div>
      <div className="card">
        <div className="flex items-center gap-5 mb-5 pb-5 border-b">
          <div className="w-20 h-20 rounded-full bg-college-navy text-white flex items-center justify-center text-3xl font-bold">{user?.name?.charAt(0)}</div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{user?.name}</h3>
            <p className="text-gray-500">{user?.email}</p>
            <div className="flex gap-2 mt-2">
              <span className="badge bg-blue-100 text-blue-800">{user?.studentId}</span>
              <span className="badge bg-green-100 text-green-800">{user?.class}</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {[['Phone',user?.phone],['Gender',user?.gender],['Blood Group',user?.bloodGroup],['Admission Year',user?.admissionYear],['Parent Name',user?.parentName],['Parent Phone',user?.parentPhone]].map(([l,v])=>v?(
            <div key={l}><p className="text-gray-500 text-xs">{l}</p><p className="font-medium text-gray-800">{v}</p></div>
          ):null)}
          {user?.subjects?.length>0 && <div className="col-span-2"><p className="text-gray-500 text-xs mb-1">Subjects</p><div className="flex flex-wrap gap-1">{user.subjects.map(s=><span key={s} className="badge bg-blue-50 text-blue-700">{s}</span>)}</div></div>}
          {user?.address && <div className="col-span-2"><p className="text-gray-500 text-xs">Address</p><p className="font-medium text-gray-800">{user.address}</p></div>}
        </div>
      </div>
      <div className="card">
        <h3 className="font-bold text-gray-800 mb-4">🔒 Change Password</h3>
        <form onSubmit={handlePwChange} className="space-y-3">
          <div><label className="label">Current Password</label><input required type="password" className="input" value={pw.current} onChange={e=>setPw({...pw,current:e.target.value})} /></div>
          <div><label className="label">New Password</label><input required type="password" className="input" value={pw.new_} onChange={e=>setPw({...pw,new_:e.target.value})} /></div>
          <div><label className="label">Confirm Password</label><input required type="password" className="input" value={pw.confirm} onChange={e=>setPw({...pw,confirm:e.target.value})} /></div>
          <button type="submit" disabled={changing} className="btn-primary">{changing?'Changing...':'Change Password'}</button>
        </form>
      </div>
      <div className="card bg-blue-50 border border-blue-200">
        <h3 className="font-semibold text-blue-800 mb-2">🏫 College Information</h3>
        <div className="text-sm text-blue-700 space-y-1">
          <p>Sri Lakshminarasimhaswamy Arts & Commerce PU College</p>
          <p>📍 Horakeredevarapura, Holalkere, Chitradurga – 577557</p>
          <p>👨‍💼 Principal: Rangaswamy J | 📞 9341112393</p>
        </div>
      </div>
    </div>
  );
}
