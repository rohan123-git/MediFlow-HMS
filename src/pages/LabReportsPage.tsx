import React, { useState } from 'react';
import { Plus, FlaskConical, AlertTriangle, CheckCircle2, Clock, Search, X } from 'lucide-react';
import { useHospitalData } from '../hooks/useHospitalData';
import { useAuth } from '../context/AuthContext';
import { LabReport } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const statusColor = (s: string) =>
  s === 'Critical' ? 'bg-red-50 text-red-600 border-red-200' :
  s === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
  'bg-amber-50 text-amber-600 border-amber-200';

export const LabReportsPage = () => {
  const { user } = useAuth();
  const { labReports, patients, doctors, addLabReport, updateLabReport } = useHospitalData();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({ patientId: '', doctorId: '', testName: '', result: '', status: 'Pending', technicianName: '' });

  const canAdd = user?.role === 'admin' || user?.role === 'doctor';

  // Role-based filter
  let visible = labReports;
  if (user?.role === 'doctor') visible = labReports.filter(r => r.doctorId === user.refId);
  if (user?.role === 'patient') visible = labReports.filter(r => r.patientId === user.refId);

  const filtered = visible.filter(r => {
    const pt = patients.find(p => p.id === r.patientId);
    const matchSearch = r.testName.toLowerCase().includes(search.toLowerCase()) ||
      (pt?.name || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || r.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLabReport({ ...form, date: new Date().toISOString().split('T')[0], status: form.status as LabReport['status'] });
    setIsModalOpen(false);
    setForm({ patientId: '', doctorId: '', testName: '', result: '', status: 'Pending', technicianName: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Lab Reports</h1>
          <p className="text-slate-500">Diagnostic results and test reports</p>
        </div>
        {canAdd && (
          <button onClick={() => setIsModalOpen(true)}
            className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-violet-200 transition-all">
            <Plus className="w-5 h-5" />Add Report
          </button>
        )}
      </div>

      {/* Critical banner */}
      {visible.filter(r => r.status === 'Critical').length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
          <p className="text-red-800 font-semibold text-sm">
            {visible.filter(r => r.status === 'Critical').length} critical report(s) require immediate attention!
          </p>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search by test name or patient..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500/20" />
        </div>
        <div className="flex gap-2">
          {['All', 'Pending', 'Completed', 'Critical'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${filterStatus === s ? 'bg-violet-600 text-white shadow' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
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
                {['Test Name', 'Patient', 'Doctor', 'Date', 'Result', 'Technician', 'Status', ''].map(h => (
                  <th key={h} className="px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(r => {
                const pt = patients.find(p => p.id === r.patientId);
                const doc = doctors.find(d => d.id === r.doctorId);
                return (
                  <motion.tr layout key={r.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <FlaskConical className={`w-4 h-4 ${r.status === 'Critical' ? 'text-red-500' : 'text-violet-500'}`} />
                        <span className="font-semibold text-slate-800 text-sm">{r.testName}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-700 font-medium">{pt?.name}</td>
                    <td className="px-5 py-4 text-sm text-slate-500">{doc?.name}</td>
                    <td className="px-5 py-4 text-sm text-slate-500">{r.date}</td>
                    <td className="px-5 py-4 text-xs text-slate-600 max-w-[200px] truncate" title={r.result}>{r.result}</td>
                    <td className="px-5 py-4 text-sm text-slate-500">{r.technicianName}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${statusColor(r.status)}`}>{r.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      {canAdd && r.status === 'Pending' && (
                        <button onClick={() => updateLabReport(r.id, { status: 'Completed' })}
                          className="text-xs text-emerald-600 hover:underline font-semibold">
                          Mark Done
                        </button>
                      )}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400">
              <FlaskConical className="w-10 h-10 mx-auto mb-2 text-slate-200" />
              <p className="font-medium">No lab reports found</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800">Add Lab Report</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Patient</label>
                    <select required value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-violet-500/20">
                      <option value="">Select Patient</option>
                      {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Doctor</label>
                    <select required value={form.doctorId} onChange={e => setForm({ ...form, doctorId: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-violet-500/20">
                      <option value="">Select Doctor</option>
                      {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Test Name</label>
                    <input required type="text" value={form.testName} onChange={e => setForm({ ...form, testName: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-violet-500/20"
                      placeholder="e.g. Complete Blood Count (CBC)" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Result</label>
                    <textarea required value={form.result} onChange={e => setForm({ ...form, result: e.target.value })} rows={2}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-violet-500/20"
                      placeholder="Enter test result..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                    <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-violet-500/20">
                      <option>Pending</option>
                      <option>Completed</option>
                      <option>Critical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Technician</label>
                    <input required type="text" value={form.technicianName} onChange={e => setForm({ ...form, technicianName: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-violet-500/20"
                      placeholder="Technician name" />
                  </div>
                </div>
                <div className="pt-2 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-2 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50">Cancel</button>
                  <button type="submit"
                    className="flex-1 px-4 py-2 bg-violet-600 text-white font-semibold rounded-xl hover:bg-violet-700 shadow-lg shadow-violet-200">
                    Add Report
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

