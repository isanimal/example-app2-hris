import { AttendanceRecord, LeaveRequest, Payslip, EmployeeProfile, TabId } from '@/lib/types';
import { Clock, CalendarRange, Banknote, ArrowRight, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  profile: EmployeeProfile;
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
  payslips: Payslip[];
  setActiveTab: (tab: TabId) => void;
}

export default function DashboardTab({ profile, attendance, leaves, payslips, setActiveTab }: Props) {
  const today = new Date().toLocaleDateString('en-CA');
  const todayAttendance = attendance.find(a => a.date === today);
  
  // Format currency
  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
  };

  const recentPayslip = payslips[0];
  const pendingLeaves = leaves.filter(l => l.status === 'Menunggu').length;

  return (
    <div className="space-y-6">
      <div className="bg-blue-600 rounded-xl p-6 sm:p-8 text-white shadow-sm border border-blue-700">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Selamat datang, {profile.name.split(' ')[0]}! 👋</h2>
        <p className="text-blue-100">Semoga harimu produktif. Jangan lupa absen ya!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Status Absensi Hari Ini */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                <Clock size={20} />
              </div>
              <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded">Hari Ini</span>
            </div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">Status Absensi</h3>
            <div className="flex items-center gap-2">
              {todayAttendance?.clockIn ? (
                <>
                  <CheckCircle2 size={20} className="text-emerald-500" />
                  <span className="text-2xl font-bold text-slate-800">Masuk ({todayAttendance.clockIn})</span>
                </>
              ) : (
                <>
                  <AlertCircle size={20} className="text-amber-500" />
                  <span className="text-2xl font-bold text-slate-800">Belum Absen</span>
                </>
              )}
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('absensi')}
            className="mt-6 flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            Buka Absensi <ArrowRight size={16} className="ml-1" />
          </button>
        </div>

        {/* Sisa Cuti */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                <CalendarRange size={20} />
              </div>
              {pendingLeaves > 0 && (
                <span className="text-xs font-medium bg-amber-50 text-amber-600 px-2.5 py-1 rounded">
                  {pendingLeaves} Menunggu
                </span>
              )}
            </div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">Sisa Cuti Tahunan</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-800">{profile.leaveBalance}</span>
              <span className="text-slate-500 text-sm font-medium">Hari</span>
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('cuti')}
            className="mt-6 flex items-center text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            Ajukan Cuti <ArrowRight size={16} className="ml-1" />
          </button>
        </div>

        {/* Gaji Terakhir */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
                <Banknote size={20} />
              </div>
              <span className="text-xs font-medium bg-purple-50 text-purple-600 px-2.5 py-1 rounded">
                {recentPayslip?.period || 'N/A'}
              </span>
            </div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">Take Home Pay Terakhir</h3>
            <div className="text-2xl font-bold text-slate-800 truncate">
              {recentPayslip ? formatRupiah(recentPayslip.netSalary) : 'Rp 0'}
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('penggajian')}
            className="mt-6 flex items-center text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors"
          >
            Lihat Slip Gaji <ArrowRight size={16} className="ml-1" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-700">Aktivitas Terbaru</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {attendance.slice(0, 3).map((record) => (
            <div key={record.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={clsx(
                  "w-10 h-10 rounded flex items-center justify-center",
                  record.status === 'Hadir' ? "bg-emerald-100 text-emerald-700" :
                  record.status === 'Terlambat' ? "bg-amber-100 text-amber-700" :
                  "bg-red-100 text-red-700"
                )}>
                  {record.status === 'Hadir' ? <CheckCircle2 size={20} /> :
                   record.status === 'Terlambat' ? <Clock size={20} /> :
                   <XCircle size={20} />}
                </div>
                <div>
                  <p className="font-medium text-slate-800">
                    {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(record.date))}
                  </p>
                  <p className="text-sm text-slate-500">
                    {record.clockIn ? `Masuk: ${record.clockIn}` : 'Tidak Hadir'} {record.clockOut ? ` • Pulang: ${record.clockOut}` : ''}
                  </p>
                </div>
              </div>
              <span className={clsx(
                "px-2 py-1 rounded text-[10px] font-bold uppercase",
                record.status === 'Hadir' ? "bg-emerald-100 text-emerald-700" :
                record.status === 'Terlambat' ? "bg-amber-100 text-amber-700" :
                "bg-red-100 text-red-700"
              )}>
                {record.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
