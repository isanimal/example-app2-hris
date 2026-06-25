import { useState, useEffect } from 'react';
import { AttendanceRecord } from '@/lib/types';
import { Clock, LogIn, LogOut, Search, Filter } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'motion/react';

interface Props {
  attendance: AttendanceRecord[];
  setAttendance: (records: AttendanceRecord[]) => void;
}

export default function AbsensiTab({ attendance, setAttendance }: Props) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const today = new Date().toLocaleDateString('en-CA');
  const todayRecord = attendance.find(a => a.date === today);

  const handleClockIn = () => {
    if (todayRecord?.clockIn) return;
    
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    // Check if late (after 09:00)
    const isLate = now.getHours() >= 9 && now.getMinutes() > 0;
    
    const newRecord: AttendanceRecord = {
      id: Math.random().toString(36).substring(7),
      date: today,
      clockIn: timeStr,
      clockOut: null,
      status: isLate ? 'Terlambat' : 'Hadir'
    };
    
    setAttendance([newRecord, ...attendance]);
  };

  const handleClockOut = () => {
    if (!todayRecord || todayRecord.clockOut) return;
    
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    const updatedRecord = { ...todayRecord, clockOut: timeStr };
    setAttendance(attendance.map(a => a.date === today ? updatedRecord : a));
  };

  const timeDisplay = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(currentTime);

  return (
    <div className="space-y-6">
      {/* Action Panel */}
      <div className="bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left flex-1">
          <p className="text-slate-500 font-medium mb-1">
            {new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(currentTime)}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 tracking-tight font-mono">
            {timeDisplay}
          </h2>
          <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm">
            <div className="flex items-center gap-1.5 text-slate-600 bg-slate-100 px-3 py-1.5 rounded font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Shift: 09:00 - 17:00
            </div>
            {todayRecord?.status && (
              <div className={clsx(
                "px-3 py-1.5 rounded font-bold uppercase text-[10px]",
                todayRecord.status === 'Hadir' ? "bg-emerald-100 text-emerald-700" :
                todayRecord.status === 'Terlambat' ? "bg-amber-100 text-amber-700" :
                "bg-red-100 text-red-700"
              )}>
                Status: {todayRecord.status}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <button
            onClick={handleClockIn}
            disabled={!!todayRecord?.clockIn}
            className={clsx(
              "flex-1 md:w-40 flex flex-col items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all",
              todayRecord?.clockIn 
                ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md"
            )}
          >
            <LogIn size={24} />
            Clock In
            {todayRecord?.clockIn && <span className="text-xs font-normal opacity-70">{todayRecord.clockIn}</span>}
          </button>
          
          <button
            onClick={handleClockOut}
            disabled={!todayRecord?.clockIn || !!todayRecord?.clockOut}
            className={clsx(
              "flex-1 md:w-40 flex flex-col items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all",
              !todayRecord?.clockIn || todayRecord?.clockOut
                ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                : "bg-orange-500 text-white hover:bg-orange-600 hover:shadow-md"
            )}
          >
            <LogOut size={24} />
            Clock Out
            {todayRecord?.clockOut && <span className="text-xs font-normal opacity-70">{todayRecord.clockOut}</span>}
          </button>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="font-bold text-slate-700">Riwayat Kehadiran</h3>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Cari tanggal..." 
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            <button className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
              <Filter size={18} />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase tracking-wider font-semibold">
              <tr className="border-b border-slate-100">
                <th className="px-6 py-3">Tanggal</th>
                <th className="px-6 py-3">Jam Masuk</th>
                <th className="px-6 py-3">Jam Keluar</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {attendance.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-slate-800">
                      {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(record.date))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock size={16} className="text-slate-400" />
                      {record.clockIn || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock size={16} className="text-slate-400" />
                      {record.clockOut || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={clsx(
                      "inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase",
                      record.status === 'Hadir' ? "bg-emerald-100 text-emerald-700" :
                      record.status === 'Terlambat' ? "bg-amber-100 text-amber-700" :
                      "bg-red-100 text-red-700"
                    )}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {attendance.length === 0 && (
          <div className="p-8 text-center text-slate-500">
            Belum ada riwayat kehadiran.
          </div>
        )}
      </div>
    </div>
  );
}
