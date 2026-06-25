import { AttendanceRecord, LeaveRequest, Payslip, EmployeeProfile } from './types';

export const initialProfile: EmployeeProfile = {
  name: 'Aditya Firman',
  position: 'Software Engineer',
  department: 'Engineering',
  joinDate: '2024-01-15',
  leaveBalance: 12,
  baseSalary: 15000000,
};

export const initialAttendance: AttendanceRecord[] = [
  { id: '1', date: '2026-06-24', clockIn: '08:50', clockOut: '17:15', status: 'Hadir' },
  { id: '2', date: '2026-06-23', clockIn: '09:10', clockOut: '17:30', status: 'Terlambat' },
  { id: '3', date: '2026-06-22', clockIn: '08:55', clockOut: '17:05', status: 'Hadir' },
  { id: '4', date: '2026-06-21', clockIn: null, clockOut: null, status: 'Alpa' },
  { id: '5', date: '2026-06-20', clockIn: '08:45', clockOut: '17:00', status: 'Hadir' },
];

export const initialLeaves: LeaveRequest[] = [
  { id: '1', type: 'Tahunan', startDate: '2026-05-10', endDate: '2026-05-12', reason: 'Liburan keluarga', status: 'Disetujui', appliedAt: '2026-04-25' },
  { id: '2', type: 'Sakit', startDate: '2026-06-05', endDate: '2026-06-05', reason: 'Demam', status: 'Disetujui', appliedAt: '2026-06-05' },
];

export const initialPayslips: Payslip[] = [
  { id: '1', period: 'Mei 2026', baseSalary: 15000000, allowance: 2000000, deduction: 750000, netSalary: 16250000, status: 'Dibayar', issueDate: '2026-05-25' },
  { id: '2', period: 'April 2026', baseSalary: 15000000, allowance: 2000000, deduction: 750000, netSalary: 16250000, status: 'Dibayar', issueDate: '2026-04-25' },
  { id: '3', period: 'Maret 2026', baseSalary: 15000000, allowance: 2000000, deduction: 750000, netSalary: 16250000, status: 'Dibayar', issueDate: '2026-03-25' },
];
