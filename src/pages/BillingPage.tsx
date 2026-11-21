import React, { useState } from 'react';
import { Plus, IndianRupee, Search, X, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useHospitalData } from '../hooks/useHospitalData';
import { useAuth } from '../context/AuthContext';
import { Bill } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const statusColor = (s: string) =>
  s === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
  s === 'Partial' ? 'bg-amber-50 text-amber-700 border-amber-200' :
  'bg-red-50 text-red-600 border-red-200';

const StatusIcon = ({ s }: { s: string }) =>
  s === 'Paid' ? <CheckCircle2 className="w-3 h-3" /> :
  s === 'Partial' ? <Clock className="w-3 h-3" /> :
  <AlertCircle className="w-3 h-3" />;

export const BillingPage = () => {
  const { user } = useAuth();
  const { bills, patients, generateBill, updateBill } = useHospitalData();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    patientId: '', consultationFee: '', medicineFee: '', labFee: '', roomFee: '',
    paidAmount: '', status: 'Pending', paymentMode: 'Cash',
  });

  const canAdd = user?.role === 'admin' || user?.role === 'receptionist';

  let visible = bills;
  if (user?.role === 'patient') visible = bills.filter(b => b.patientId === user.refId);

  const totalRevenue = visible.reduce((s, b) => s + b.paidAmount, 0);
  const totalPending = visible.reduce((s, b) => s + (b.totalAmount - b.paidAmount), 0);

  const filtered = visible.filter(b => {
    const pt = patients.find(p => p.id === b.patientId);
    const matchSearch = (pt?.name || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || b.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const consultationFee = parseFloat(form.consultationFee) || 0;
    const medicineFee = parseFloat(form.medicineFee) || 0;
    const labFee = parseFloat(form.labFee) || 0;
    const roomFee = parseFloat(form.roomFee) || 0;
    const paidAmount = parseFloat(form.paidAmount) || 0;
    const totalAmount = consultationFee + medicineFee + labFee + roomFee;
    const status: Bill['status'] = paidAmount >= totalAmount ? 'Paid' : paidAmount > 0 ? 'Partial' : 'Pending';
    generateBill({
      patientId: form.patientId,
      consultationFee, medicineFee, labFee, roomFee,
      totalAmount, paidAmount,
      status,
      paymentMode: paidAmount > 0 ? form.paymentMode as Bill['paymentMode'] : undefined,
    });
    setIsModalOpen(false);
    setForm({ patientId: '', consultationFee: '', medicineFee: '', labFee: '', roomFee: '', paidAmount: '', status: 'Pending', paymentMode: 'Cash' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Billing & Payments</h1>
          <p className="text-slate-500">Manage patient invoices and payment records</p>
        </div>
        {canAdd && (
          <button onClick={() => setIsModalOpen(true)}
            className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-amber-200 transition-all">
            <Plus className="w-5 h-5" />Generate Bill
          </button>
        )}
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-5">
        {[
          { label: 'Total Collected', value: `₹${totalRevenue.toLocaleString()}`, color: 'bg-emerald-600', icon: CheckCircle2 },
          { label: 'Outstanding Dues', value: `₹${totalPending.toLocaleString()}`, color: 'bg-rose-500', icon: AlertCircle },
          { label: 'Total Invoices', value: visible.length, color: 'bg-amber-500', icon: IndianRupee },
        ].map((s, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`${s.color} p-3 rounded-2xl`}><s.icon className="w-5 h-5 text-white" /></div>
            <div>
              <p className="text-slate-500 text-sm">{s.label}</p>
              <p className="text-xl font-bold text-slate-800">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search patient..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-500/20" />
        </div>
        <div className="flex gap-2">
          {['All', 'Paid', 'Partial', 'Pending'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${filterStatus === s ? 'bg-amber-500 text-white shadow' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/80">
                {['Patient', 'Consultation', 'Medicines', 'Lab', 'Room', 'Total', 'Paid', 'Due', 'Mode', 'Date', 'Status', ''].map(h => (
                  <th key={h} className="px-4 py-4 text-xs font-bold text-slate-500 uppercase whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(b => {
                const pt = patients.find(p => p.id === b.patientId);
                const due = b.totalAmount - b.paidAmount;
                return (
                  <tr key={b.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-4 py-4 font-semibold text-slate-800 text-sm whitespace-nowrap">{pt?.name}</td>
                    <td className="px-4 py-4 text-sm text-slate-600">₹{b.consultationFee.toLocaleString()}</td>
                    <td className="px-4 py-4 text-sm text-slate-600">₹{b.medicineFee.toLocaleString()}</td>
                    <td className="px-4 py-4 text-sm text-slate-600">₹{b.labFee.toLocaleString()}</td>
                    <td className="px-4 py-4 text-sm text-slate-600">₹{b.roomFee.toLocaleString()}</td>
                    <td className="px-4 py-4 text-sm font-bold text-slate-800">₹{b.totalAmount.toLocaleString()}</td>
                    <td className="px-4 py-4 text-sm text-emerald-600 font-semibold">₹{b.paidAmount.toLocaleString()}</td>
                    <td className="px-4 py-4 text-sm text-red-600 font-semibold">{due > 0 ? `₹${due.toLocaleString()}` : '—'}</td>
                    <td className="px-4 py-4 text-xs text-slate-500">{b.paymentMode || '—'}</td>
                    <td className="px-4 py-4 text-xs text-slate-400 whitespace-nowrap">{b.date.split('T')[0]}</td>
                    <td className="px-4 py-4">
                      <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold border w-fit ${statusColor(b.status)}`}>
                        <StatusIcon s={b.status} />{b.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {canAdd && b.status !== 'Paid' && (
                        <button onClick={() => updateBill(b.id, { status: 'Paid', paidAmount: b.totalAmount })}
                          className="text-xs text-emerald-600 font-bold hover:underline whitespace-nowrap">
                          Mark Paid
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400">
              <IndianRupee className="w-10 h-10 mx-auto mb-2 text-slate-200" />
              <p className="font-medium">No billing records found</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800">Generate Bill</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full"><X className="w-5 h-5 text-slate-400" /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Patient *</label>
                  <select required value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                    <option value="">Select Patient</option>
                    {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Consultation Fee (₹)', field: 'consultationFee' },
                    { label: 'Medicine Fee (₹)', field: 'medicineFee' },
                    { label: 'Lab Fee (₹)', field: 'labFee' },
                    { label: 'Room/Ward Fee (₹)', field: 'roomFee' },
                    { label: 'Amount Paid (₹)', field: 'paidAmount' },
                  ].map(f => (
                    <div key={f.field} className={f.field === 'paidAmount' ? 'col-span-2' : ''}>
                      <label className="block text-sm font-medium text-slate-700 mb-1">{f.label}</label>
                      <input type="number" min="0" value={(form as any)[f.field]}
                        onChange={e => setForm({ ...form, [f.field]: e.target.value })}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" placeholder="0" />
                    </div>
                  ))}
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Payment Mode</label>
                    <select value={form.paymentMode} onChange={e => setForm({ ...form, paymentMode: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                      <option>Cash</option>
                      <option>Card</option>
                      <option>UPI</option>
                      <option>Insurance</option>
                    </select>
                  </div>
                </div>
                <div className="pt-2 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-2 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50">Cancel</button>
                  <button type="submit"
                    className="flex-1 px-4 py-2 bg-amber-500 text-white font-semibold rounded-xl hover:bg-amber-600 shadow-lg shadow-amber-200">
                    Generate Bill
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
