import React, { useState } from 'react';
import { Plus, FileText, Search, X, Trash2 } from 'lucide-react';
import { useHospitalData } from '../hooks/useHospitalData';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';

export const PrescriptionsPage = () => {
  const { user } = useAuth();
  const { prescriptions, patients, doctors, addPrescription } = useHospitalData();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', duration: '', instructions: '' }]);
  const [form, setForm] = useState({ patientId: '', doctorId: user?.refId || '', notes: '', followUpDate: '' });

  const canAdd = user?.role === 'admin' || user?.role === 'doctor';

  let visible = prescriptions;
  if (user?.role === 'doctor') visible = prescriptions.filter(rx => rx.doctorId === user.refId);
  if (user?.role === 'patient') visible = prescriptions.filter(rx => rx.patientId === user.refId);

  const filtered = visible.filter(rx => {
    const pt = patients.find(p => p.id === rx.patientId);
    return (pt?.name || '').toLowerCase().includes(search.toLowerCase()) ||
      rx.medicines.some(m => m.name.toLowerCase().includes(search.toLowerCase()));
  });

  const addMedicine = () => setMedicines(prev => [...prev, { name: '', dosage: '', duration: '', instructions: '' }]);
  const removeMedicine = (i: number) => setMedicines(prev => prev.filter((_, idx) => idx !== i));
  const updateMed = (i: number, field: string, val: string) =>
    setMedicines(prev => prev.map((m, idx) => idx === i ? { ...m, [field]: val } : m));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPrescription({ ...form, medicines, date: new Date().toISOString().split('T')[0] });
    setIsModalOpen(false);
    setForm({ patientId: '', doctorId: user?.refId || '', notes: '', followUpDate: '' });
    setMedicines([{ name: '', dosage: '', duration: '', instructions: '' }]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Prescriptions</h1>
          <p className="text-slate-500">Medicine prescriptions issued by doctors</p>
        </div>
        {canAdd && (
          <button onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-indigo-200 transition-all">
            <Plus className="w-5 h-5" />New Prescription
          </button>
        )}
      </div>

      {/* Search */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search by patient name or medicine..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20" />
        </div>
      </div>

      {/* Prescription cards */}
      <div className="space-y-4">
        {filtered.map(rx => {
          const pt = patients.find(p => p.id === rx.patientId);
          const doc = doctors.find(d => d.id === rx.doctorId);
          return (
            <motion.div layout key={rx.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div className="bg-indigo-100 p-2.5 rounded-2xl">
                    <FileText className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{pt?.name || 'Unknown Patient'}</p>
                    <p className="text-xs text-slate-500">Prescribed by {doc?.name} · {rx.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {rx.followUpDate && (
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 uppercase font-bold">Follow-up</p>
                      <p className="text-sm font-bold text-indigo-700">{rx.followUpDate}</p>
                    </div>
                  )}
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full">
                    {rx.medicines.length} Medicine{rx.medicines.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              {/* Medicines */}
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-xs text-slate-400 uppercase font-bold border-b border-slate-50">
                        <th className="pb-3 text-left">#</th>
                        <th className="pb-3 text-left">Medicine</th>
                        <th className="pb-3 text-left">Dosage</th>
                        <th className="pb-3 text-left">Duration</th>
                        <th className="pb-3 text-left">Instructions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {rx.medicines.map((m, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="py-2.5 text-slate-400 text-xs">{i + 1}</td>
                          <td className="py-2.5 font-semibold text-slate-800">{m.name}</td>
                          <td className="py-2.5 text-slate-600">{m.dosage}</td>
                          <td className="py-2.5 text-slate-600">{m.duration}</td>
                          <td className="py-2.5 text-slate-500 text-xs">{m.instructions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {rx.notes && (
                  <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-100">
                    <p className="text-xs text-amber-700 font-medium">📝 Doctor's Notes: {rx.notes}</p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400 bg-white rounded-3xl border border-dashed border-slate-200">
            <FileText className="w-10 h-10 mx-auto mb-2 text-slate-200" />
            <p className="font-medium">No prescriptions found</p>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center shrink-0">
                <h2 className="text-xl font-bold text-slate-800">New Prescription</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full"><X className="w-5 h-5 text-slate-400" /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Patient *</label>
                    <select required value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                      <option value="">Select Patient</option>
                      {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Doctor *</label>
                    <select required value={form.doctorId} onChange={e => setForm({ ...form, doctorId: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                      <option value="">Select Doctor</option>
                      {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Follow-up Date</label>
                    <input type="date" value={form.followUpDate} onChange={e => setForm({ ...form, followUpDate: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
                  </div>
                </div>

                {/* Medicines */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-sm font-bold text-slate-700">Medicines</label>
                    <button type="button" onClick={addMedicine}
                      className="text-xs text-indigo-600 font-bold flex items-center gap-1 hover:underline">
                      <Plus className="w-3 h-3" /> Add Medicine
                    </button>
                  </div>
                  <div className="space-y-3">
                    {medicines.map((m, i) => (
                      <div key={i} className="grid grid-cols-5 gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <input required type="text" placeholder="Medicine name" value={m.name} onChange={e => updateMed(i, 'name', e.target.value)}
                          className="col-span-2 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs outline-none" />
                        <input required type="text" placeholder="Dosage" value={m.dosage} onChange={e => updateMed(i, 'dosage', e.target.value)}
                          className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs outline-none" />
                        <input required type="text" placeholder="Duration" value={m.duration} onChange={e => updateMed(i, 'duration', e.target.value)}
                          className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs outline-none" />
                        <div className="flex items-center gap-1">
                          <input type="text" placeholder="Instructions" value={m.instructions} onChange={e => updateMed(i, 'instructions', e.target.value)}
                            className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs outline-none" />
                          {medicines.length > 1 && (
                            <button type="button" onClick={() => removeMedicine(i)} className="p-1 text-red-400 hover:text-red-600">
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Doctor's Notes</label>
                  <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={2}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm"
                    placeholder="Diet, lifestyle instructions..." />
                </div>

                <div className="pt-2 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-2 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50">Cancel</button>
                  <button type="submit"
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200">
                    Issue Prescription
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

