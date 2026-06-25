export type TabId = 'dashboard' | 'absensi' | 'cuti' | 'penggajian';

export type AttendanceRecord = {
  id: string;
  date: string; // YYYY-MM-DD
  clockIn: string | null; // HH:mm
  clockOut: string | null; // HH:mm
  status: 'Hadir' | 'Terlambat' | 'Alpa' | 'Belum Hadir';
};

export type LeaveRequest = {
  id: string;
  type: 'Tahunan' | 'Sakit' | 'Penting' | 'Lainnya';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Menunggu' | 'Disetujui' | 'Ditolak';
  appliedAt: string;
};

export type Payslip = {
  id: string;
  period: string;
  baseSalary: number;
  allowance: number;
  deduction: number;
  netSalary: number;
  status: 'Dibayar' | 'Diproses';
  issueDate: string;
};

export type EmployeeProfile = {
  name: string;
  position: string;
  department: string;
  joinDate: string;
  leaveBalance: number;
  baseSalary: number;
};
