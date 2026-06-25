import { useState } from 'react';
import { Payslip } from '@/lib/types';
import { FileText, Download, Eye, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import clsx from 'clsx';

interface Props {
  payslips: Payslip[];
}

export default function PenggajianTab({ payslips }: Props) {
  const [selectedPayslip, setSelectedPayslip] = useState<Payslip | null>(null);

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Payslip List */}
      <div className="lg:col-span-1 space-y-4">
        <h3 className="font-bold text-slate-700 text-lg mb-4">Riwayat Slip Gaji</h3>
        <div className="space-y-3">
          {payslips.map((payslip) => (
            <button
              key={payslip.id}
              onClick={() => setSelectedPayslip(payslip)}
              className={clsx(
                "w-full text-left p-4 rounded-xl border transition-all duration-200 group shadow-sm",
                selectedPayslip?.id === payslip.id
                  ? "bg-blue-50 border-blue-200"
                  : "bg-white border-slate-200 hover:border-blue-200 hover:bg-slate-50"
              )}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                  {payslip.period}
                </span>
                <ChevronRight size={18} className={clsx(
                  "transition-colors",
                  selectedPayslip?.id === payslip.id ? "text-blue-600" : "text-slate-400 group-hover:text-blue-400"
                )} />
              </div>
              <div className="flex justify-between items-end">
                <div className="text-xs text-slate-500 font-medium">
                  Total Diterima
                </div>
                <div className={clsx(
                  "font-bold",
                  selectedPayslip?.id === payslip.id ? "text-blue-700" : "text-slate-800"
                )}>
                  {formatRupiah(payslip.netSalary)}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Payslip Detail */}
      <div className="lg:col-span-2">
        <AnimatePresence mode="wait">
          {selectedPayslip ? (
            <motion.div
              key={selectedPayslip.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Header */}
              <div className="bg-slate-50 p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Slip Gaji</h2>
                  <p className="text-slate-500 text-sm mt-1">Periode {selectedPayslip.period}</p>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors shadow-sm">
                    <Eye size={16} /> Preview
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm">
                    <Download size={16} /> Unduh PDF
                  </button>
                </div>
              </div>

              <div className="p-6">
                {/* Employee Info Header */}
                <div className="flex flex-wrap gap-x-12 gap-y-4 mb-6 pb-6 border-b border-slate-100 text-sm">
                  <div>
                    <span className="text-slate-500 block mb-1 font-medium">Tanggal Terbit</span>
                    <span className="font-semibold text-slate-800">
                      {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(selectedPayslip.issueDate))}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1 font-medium">Status</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded uppercase text-[10px]">
                       {selectedPayslip.status}
                    </span>
                  </div>
                </div>

                {/* Salary Breakdown */}
                <div className="space-y-6">
                  {/* Pemasukan */}
                  <div>
                    <h3 className="font-semibold text-slate-700 mb-3 flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                      Pemasukan
                    </h3>
                    <div className="bg-slate-50 rounded-lg p-4 space-y-3 text-sm">
                      <div className="flex justify-between items-center text-slate-700">
                        <span>Gaji Pokok</span>
                        <span className="font-medium">{formatRupiah(selectedPayslip.baseSalary)}</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-700">
                        <span>Tunjangan Kinerja / Makan / Transport</span>
                        <span className="font-medium">{formatRupiah(selectedPayslip.allowance)}</span>
                      </div>
                      <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                        <span className="font-semibold text-slate-800">Total Pemasukan</span>
                        <span className="font-semibold text-slate-800">
                          {formatRupiah(selectedPayslip.baseSalary + selectedPayslip.allowance)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Potongan */}
                  <div>
                    <h3 className="font-semibold text-slate-700 mb-3 flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                      Potongan
                    </h3>
                    <div className="bg-slate-50 rounded-lg p-4 space-y-3 text-sm">
                      <div className="flex justify-between items-center text-slate-700">
                        <span>Pajak (PPh 21) & BPJS</span>
                        <span className="font-medium text-red-600">- {formatRupiah(selectedPayslip.deduction)}</span>
                      </div>
                      <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                        <span className="font-semibold text-slate-800">Total Potongan</span>
                        <span className="font-semibold text-red-600">
                          - {formatRupiah(selectedPayslip.deduction)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Take Home Pay */}
                  <div className="mt-6 bg-white border border-slate-200 shadow-sm rounded-lg p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="text-slate-500 font-medium mb-1 text-sm">Take Home Pay</h3>
                      <p className="text-xs text-slate-400">Total gaji bersih yang ditransfer</p>
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-800">
                      {formatRupiah(selectedPayslip.netSalary)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-400 bg-white rounded-xl border border-slate-200 shadow-sm border-dashed">
              <FileText size={48} className="mb-4 opacity-20" />
              <p>Pilih slip gaji di sebelah kiri untuk melihat detail.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
