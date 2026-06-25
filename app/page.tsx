'use client';

import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Clock, 
  CalendarRange, 
  Banknote, 
  LogOut, 
  Menu, 
  X,
  UserCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import clsx from 'clsx';
import { TabId, AttendanceRecord, LeaveRequest, Payslip, EmployeeProfile } from '@/lib/types';
import { initialProfile, initialAttendance, initialLeaves, initialPayslips } from '@/lib/initial-data';
import DashboardTab from '@/components/tabs/DashboardTab';
import AbsensiTab from '@/components/tabs/AbsensiTab';
import CutiTab from '@/components/tabs/CutiTab';
import PenggajianTab from '@/components/tabs/PenggajianTab';

export default function HRISApp() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // App State
  const [profile, setProfile] = useState<EmployeeProfile>(initialProfile);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [payslips, setPayslips] = useState<Payslip[]>([]);

  // Load state from local storage or initialize
  useEffect(() => {
    const storedAttendance = localStorage.getItem('hris_attendance');
    const storedLeaves = localStorage.getItem('hris_leaves');
    const storedPayslips = localStorage.getItem('hris_payslips');
    const storedProfile = localStorage.getItem('hris_profile');

    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (storedAttendance) setAttendance(JSON.parse(storedAttendance));
    else setAttendance(initialAttendance);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (storedLeaves) setLeaves(JSON.parse(storedLeaves));
    else setLeaves(initialLeaves);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (storedPayslips) setPayslips(JSON.parse(storedPayslips));
    else setPayslips(initialPayslips);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (storedProfile) setProfile(JSON.parse(storedProfile));
    else setProfile(initialProfile);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true);
  }, []);

  // Save to local storage whenever state changes (if loaded)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('hris_attendance', JSON.stringify(attendance));
      localStorage.setItem('hris_leaves', JSON.stringify(leaves));
      localStorage.setItem('hris_payslips', JSON.stringify(payslips));
      localStorage.setItem('hris_profile', JSON.stringify(profile));
    }
  }, [attendance, leaves, payslips, profile, isLoaded]);

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'absensi', label: 'Absensi', icon: <Clock size={20} /> },
    { id: 'cuti', label: 'Cuti', icon: <CalendarRange size={20} /> },
    { id: 'penggajian', label: 'Penggajian', icon: <Banknote size={20} /> },
  ];

  if (!isLoaded) return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;

  return (
    <div className="flex h-screen bg-[#F1F5F9] text-slate-800 font-sans overflow-hidden">
      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={clsx(
          "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#1E293B] transform transition-transform duration-300 ease-in-out flex flex-col",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="h-16 flex items-center px-6 justify-between lg:justify-start gap-3">
          <div className="flex items-center gap-3 text-white font-bold text-xl tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
              <span className="text-white text-lg">H</span>
            </div>
            NexusHR
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto mt-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={clsx(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                activeTab === item.id 
                  ? "bg-blue-600 text-white" 
                  : "text-slate-400 hover:text-white"
              )}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center overflow-hidden shrink-0">
              <span className="font-bold">{profile.name.substring(0, 2).toUpperCase()}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{profile.name}</p>
              <p className="text-xs text-slate-400 truncate">{profile.position}</p>
            </div>
            <button className="text-slate-400 hover:text-red-400 transition-colors p-1" title="Keluar">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden text-slate-500 p-2 -ml-2 rounded-lg hover:bg-slate-100"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-slate-800 capitalize hidden sm:block">
              {navItems.find(t => t.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <div className="text-right hidden sm:block">
              <p className="font-medium text-slate-800">{new Intl.DateTimeFormat('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date())}</p>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'dashboard' && (
                  <DashboardTab 
                    profile={profile} 
                    attendance={attendance} 
                    leaves={leaves} 
                    payslips={payslips}
                    setActiveTab={setActiveTab}
                  />
                )}
                {activeTab === 'absensi' && (
                  <AbsensiTab 
                    attendance={attendance} 
                    setAttendance={setAttendance} 
                  />
                )}
                {activeTab === 'cuti' && (
                  <CutiTab 
                    leaves={leaves} 
                    setLeaves={setLeaves}
                    profile={profile}
                    setProfile={setProfile}
                  />
                )}
                {activeTab === 'penggajian' && (
                  <PenggajianTab 
                    payslips={payslips} 
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
