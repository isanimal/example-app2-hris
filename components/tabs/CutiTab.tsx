import { useState } from 'react';
import { LeaveRequest, EmployeeProfile } from '@/lib/types';
import { Plus, Clock, CheckCircle2, XCircle, FileText } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  leaves: LeaveRequest[];
  setLeaves: (leaves: LeaveRequest[]) => void;
  profile: EmployeeProfile;
  setProfile: (profile: EmployeeProfile) => void;
}

export default function CutiTab({ leaves, setLeaves, profile, setProfile }: Props) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: 'Tahunan' as LeaveRequest['type'],
    startDate: '',
    endDate: '',
    reason: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Calculate days requested (simple calculation for demo)
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    if (formData.type === 'Tahunan' && profile.leaveBalance < diffDays) {
      alert('Sisa cuti tahunan tidak mencukupi!');
      return;
    }

    const newLeave: LeaveRequest = {
      id: Math.random().toString(36).substring(7),
      ...formData,
      status: 'Menunggu',
      appliedAt: new Date().toLocaleDateString('en-CA')
    };

    setLeaves([newLeave, ...leaves]);
    
    if (formData.type === 'Tahunan') {
      setProfile({ ...profile, leaveBalance: profile.leaveBalance - diffDays });
    }

    setIsFormOpen(false);
    setFormData({ type: 'Tahunan', startDate: '', endDate: '', reason: '' });
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10">
            <p className="text-sm text-slate-500 font-medium mb-1">Sisa Cuti Tahunan</p>
            <div className="flex items-end gap-2">
              <h3 className="text-4xl font-bold text-slate-800">{profile.leaveBalance}</h3>
              <span className="text-slate-500 pb-1 font-medium">Hari</span>
            </div>
            <p className="text-xs text-slate-400 mt-4">Diperbarui pada awal tahun</p>
          </div>
        </div>

        <button 
          onClick={() => setIsFormOpen(true)}
          className="bg-white border border-slate-200 shadow-sm hover:border-blue-300 hover:bg-blue-50 rounded-xl p-6 flex flex-col items-center justify-center text-slate-600 transition-all group min-h-[160px]"
        >
          <div className="w-12 h-12 rounded bg-slate-100 group-hover:bg-blue-100 group-hover:text-blue-600 flex items-center justify-center mb-3 transition-colors">
            <Plus size={24} />
          </div>
          <span className="font-bold text-slate-700 group-hover:text-blue-700">Ajukan Cuti Baru</span>
          <span className="text-xs text-slate-400 mt-1">Pilih tanggal dan jenis cuti</span>
        </button>
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md overflow-hidden shadow-xl animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">Pengajuan Cuti</h3>
              <button onClick={() => setIsFormOpen(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Jenis Cuti</label>
                <select 
                  required
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value as LeaveRequest['type']})}
                  className="w-full border border-slate-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="Tahunan">Cuti Tahunan</option>
                  <option value="Sakit">Sakit</option>
                  <option value="Penting">Keperluan Penting</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Mulai</label>
                  <input 
                    type="date" 
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tanggal Selesai</label>
                  <input 
                    type="date" 
                    required
                    value={formData.endDate}
                    min={formData.startDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Alasan</label>
                <textarea 
                  required
                  rows={3}
                  value={formData.reason}
                  onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
                  placeholder="Jelaskan alasan cuti..."
                ></textarea>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsFormOpen(false)}
                  className="flex-1 py-2 border border-slate-300 text-slate-600 rounded font-bold hover:bg-slate-50 transition-colors text-sm"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2 bg-blue-600 text-white rounded font-bold hover:bg-blue-700 transition-colors text-sm"
                >
                  Ajukan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* History */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center">
          <h4 className="font-bold text-slate-700">Antrian Cuti</h4>
          <span className="px-2 py-0.5 bg-blue-100 text-blue-600 rounded-full text-xs font-bold">{leaves.filter(l => l.status === 'Menunggu').length} Baru</span>
        </div>
        <div className="divide-y divide-slate-100 p-5">
          {leaves.map((leave) => (
            <div key={leave.id} className="flex gap-4 items-start pb-4 last:pb-0 pt-4 first:pt-0">
              <div className="w-10 h-10 rounded bg-slate-100 flex-shrink-0 flex items-center justify-center text-slate-400">
                <FileText size={20} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{leave.type}</p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">&quot;{leave.reason}&quot;</p>
                  </div>
                  <span className={clsx(
                    "px-2 py-1 rounded text-[10px] font-bold uppercase shrink-0",
                    leave.status === 'Disetujui' ? "bg-emerald-100 text-emerald-700" :
                    leave.status === 'Ditolak' ? "bg-red-100 text-red-700" :
                    "bg-amber-100 text-amber-700"
                  )}>
                    {leave.status}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <p className="text-[10px] text-slate-400">
                    Mulai: {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(leave.startDate))}
                  </p>
                  {leave.status === 'Menunggu' && (
                    <div className="flex gap-2">
                       <span className="text-[10px] text-slate-400 italic">Menunggu verifikasi...</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {leaves.length === 0 && (
            <div className="p-8 text-center text-slate-500 text-sm">
              Belum ada riwayat pengajuan cuti.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CalendarRangeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M16 2v4" />
      <path d="M8 2v4" />
      <path d="M3 10h18" />
      <path d="M17 14h-6" />
      <path d="M13 18H7" />
      <path d="M7 14h.01" />
      <path d="M17 18h.01" />
    </svg>
  )
}
