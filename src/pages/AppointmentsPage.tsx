import React, { useState } from 'react';
import { Plus, Calendar, Clock, User, UserRound, CheckCircle2, XCircle, AlertCircle, Edit2, Search } from 'lucide-react';
import { useHospitalData } from '../hooks/useHospitalData';
import { useAuth } from '../context/AuthContext';
import { Appointment } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';

const statusColor = (s: string) =>
  s === 'Scheduled' ? 'bg-blue-50 text-blue-600 border-blue-100' :
  s === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
  'bg-red-50 text-red-500 border-red-100';

const typeColor = (t: string) =>
  t === 'Emergency' ? 'bg-red-100 text-red-700' :
  t === 'Follow-up' ? 'bg-amber-100 text-amber-700' :
  'bg-blue-100 text-blue-700';

export const AppointmentsPage = () => {
  const { user } = useAuth();
  const { appointments, patients, doctors, bookAppointment, updateAppointment, updateAppointmentStatus, deleteAppointment } = useHospitalData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApt, setEditingApt] = useState<Appointment | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const canAdd = user?.role !== 'patient';

  // Role-based filter
  let visible = appointments;
  if (user?.role === 'doctor') visible = appointments.filter(a => a.doctorId === user.refId);
  if (user?.role === 'patient') visible = appointments.filter(a => a.patientId === user.refId);

  const filtered = visible
    .filter(a => {
      const pt = patients.find(p => p.id === a.patientId);
      const doc = doctors.find(d => d.id === a.doctorId);
      const matchSearch = (pt?.name || '').toLowerCase().includes(search.toLowerCase()) ||
        (doc?.name || '').toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === 'All' || a.status === filterStatus;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const emptyForm = {
    patientId: patients[0]?.id || '',
    doctorId: doctors[0]?.id || '',
    date: format(new Date(), 'yyyy-MM-dd'),
    time: '10:00',
    type: 'Consultation',
    notes: '',
  };
  const [form, setForm] = useState<any>(emptyForm);

  const openModal = (a?: Appointment) => {
    if (a) { setEditingApt(a); setForm({ patientId: a.patientId, doctorId: a.doctorId, date: a.date, time: a.time, type: a.type, notes: a.notes || '' }); }
    else { setEditingApt(null); setForm(emptyForm); }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingApt) updateAppointment(editingApt.id, form);
    else bookAppointment({ ...form, status: 'Scheduled' });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Appointments</h1>
          <p className="text-slate-500">Schedule and track patient visits</p>
        </div>
        {canAdd && (
          <button onClick={() => openModal()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-emerald-200 transition-all">
            <Plus className="w-5 h-5" />Book Appointment
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search by patient or doctor..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500/20" />
        </div>
        <div className="flex gap-2">
          {['All', 'Scheduled', 'Completed', 'Cancelled'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${filterStatus === s ? 'bg-emerald-600 text-white shadow' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map(a => {
          const pt = patients.find(p => p.id === a.patientId);
          const doc = doctors.find(d => d.id === a.doctorId);
          return (
            <motion.div layout key={a.id}
              className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                {/* Date box */}
                <div className="flex flex-col items-center bg-slate-50 rounded-2xl p-3 min-w-[64px] border border-slate-100">
                  <span className="text-xs font-bold text-slate-400 uppercase">{format(new Date(a.date + 'T00:00:00'), 'MMM')}</span>
                  <span className="text-2xl font-bold text-slate-800">{format(new Date(a.date + 'T00:00:00'), 'dd')}</span>
                  <span className="text-[10px] text-slate-400">{format(new Date(a.date + 'T00:00:00'), 'EEE')}</span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="font-bold text-slate-800">{pt?.name || 'Unknown'}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${typeColor(a.type)}`}>{a.type}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <UserRound className="w-4 h-4 text-blue-400" />
                    <span className="text-sm text-slate-600">{doc?.name} · {doc?.specialization}</span>
                  </div>
                  {a.notes && <p className="text-xs text-slate-400 italic">{a.notes}</p>}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="text-sm font-medium">{a.time}</span>
                </div>
                <span className={`px-3 py-1 rounded-full border text-xs font-bold ${statusColor(a.status)}`}>{a.status}</span>

                {canAdd && a.status === 'Scheduled' && (
                  <div className="flex gap-1">
                    <button onClick={() => openModal(a)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl" title="Edit">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => updateAppointmentStatus(a.id, 'Completed')} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-xl" title="Complete">
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => updateAppointmentStatus(a.id, 'Cancelled')} className="p-2 text-red-500 hover:bg-red-50 rounded-xl" title="Cancel">
                      <XCircle className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400 bg-white rounded-3xl border border-dashed border-slate-200">
            <AlertCircle className="w-10 h-10 mx-auto mb-2 text-slate-200" />
            <p className="font-medium">No appointments found</p>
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
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800">{editingApt ? 'Edit Appointment' : 'Book Appointment'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full"><XCircle className="w-5 h-5 text-slate-400" /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Patient *</label>
                  <select required value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                    {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Doctor *</label>
                  <select required value={form.doctorId} onChange={e => setForm({ ...form, doctorId: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                    {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                    <option>Consultation</option><option>Follow-up</option><option>Emergency</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date *</label>
                    <input required type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Time *</label>
                    <input required type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
                  <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={2}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm"
                    placeholder="Reason for appointment..." />
                </div>
                <div className="pt-2 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-2 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50">Cancel</button>
                  <button type="submit"
                    className="flex-1 px-4 py-2 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-200">
                    {editingApt ? 'Update' : 'Confirm Booking'}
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
