import React, { useState } from 'react';
import { Plus, Search, Filter, Edit2, Trash2, X, Phone, MapPin, Droplets } from 'lucide-react';
import { useHospitalData } from '../hooks/useHospitalData';
import { useAuth } from '../context/AuthContext';
import { Patient } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const statusColor = (s: string) =>
  s === 'Admitted' ? 'bg-red-50 text-red-600 border-red-100' :
  s === 'Outpatient' ? 'bg-blue-50 text-blue-600 border-blue-100' :
  'bg-slate-50 text-slate-500 border-slate-100';

export const PatientsPage = () => {
  const { user } = useAuth();
  const { patients, doctors, addPatient, updatePatient, deletePatient } = useHospitalData();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);

  const canEdit = user?.role === 'admin' || user?.role === 'receptionist';

  // For patient role: only see own record
  let visible = patients;
  if (user?.role === 'patient') visible = patients.filter(p => p.id === user.refId);

  const filtered = visible.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.disease.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search);
    const matchStatus = filterStatus === 'All' || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const emptyForm = {
    name: '', age: '', gender: 'Male', phone: '', email: '', address: '', bloodGroup: 'O+',
    disease: '', assignedDoctorId: doctors[0]?.id || '', status: 'Outpatient',
    emergencyContact: '', ward: '', bedNumber: '',
  };
  const [form, setForm] = useState<any>(emptyForm);

  const openModal = (p?: Patient) => {
    if (p) {
      setEditingPatient(p);
      setForm({ ...p, age: p.age.toString() });
    } else {
      setEditingPatient(null);
      setForm(emptyForm);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => { setIsModalOpen(false); setEditingPatient(null); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = { ...form, age: parseInt(form.age) };
    if (editingPatient) updatePatient(editingPatient.id, data);
    else addPatient(data);
    closeModal();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Patient Management</h1>
          <p className="text-slate-500">Manage all patient records and health information</p>
        </div>
        {canEdit && (
          <button onClick={() => openModal()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-blue-200 transition-all">
            <Plus className="w-5 h-5" />Add New Patient
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search by name, disease or phone..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20" />
        </div>
        <div className="flex gap-2">
          {['All', 'Admitted', 'Outpatient', 'Discharged'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${filterStatus === s ? 'bg-blue-600 text-white shadow' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(p => {
          const doc = doctors.find(d => d.id === p.assignedDoctorId);
          return (
            <motion.div layout key={p.id} whileHover={{ y: -4 }}
              className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                    {p.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{p.name}</h3>
                    <p className="text-slate-400 text-xs">{p.age}y · {p.gender}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${statusColor(p.status)}`}>{p.status}</span>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2 text-slate-600">
                  <Droplets className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span className="font-semibold">{p.bloodGroup}</span>
                  <span className="text-slate-300">·</span>
                  <span className="px-1.5 py-0.5 bg-red-50 text-red-600 rounded-md text-xs font-bold">{p.disease}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="text-xs">{p.phone}</span>
                </div>
                {p.address && (
                  <div className="flex items-center gap-2 text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-xs truncate">{p.address}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                <div className="text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{doc?.name || 'Unassigned'}</span>
                  {doc && <span className="text-slate-400"> · {doc.specialization}</span>}
                </div>
                {canEdit && (
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openModal(p)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => deletePatient(p.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-400 bg-white rounded-3xl border border-dashed border-slate-200">
          <p className="font-medium">No patients found</p>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeModal} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center shrink-0">
                <h2 className="text-xl font-bold text-slate-800">{editingPatient ? 'Edit Patient' : 'Add New Patient'}</h2>
                <button onClick={closeModal} className="p-2 hover:bg-slate-100 rounded-full"><X className="w-5 h-5 text-slate-400" /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                    <input required type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-blue-500/20" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Age *</label>
                    <input required type="number" min="0" max="120" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-blue-500/20" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Gender *</label>
                    <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                      <option>Male</option><option>Female</option><option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Blood Group</label>
                    <select value={form.bloodGroup} onChange={e => setForm({ ...form, bloodGroup: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                      {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(g => <option key={g}>{g}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone *</label>
                    <input required type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                    <input type="text" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Disease / Diagnosis *</label>
                    <input required type="text" value={form.disease} onChange={e => setForm({ ...form, disease: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Assigned Doctor</label>
                    <select value={form.assignedDoctorId} onChange={e => setForm({ ...form, assignedDoctorId: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                      {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                    <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm">
                      <option>Outpatient</option><option>Admitted</option><option>Discharged</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Emergency Contact</label>
                    <input type="tel" value={form.emergencyContact} onChange={e => setForm({ ...form, emergencyContact: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" />
                  </div>
                  {form.status === 'Admitted' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Ward</label>
                        <input type="text" value={form.ward} onChange={e => setForm({ ...form, ward: e.target.value })}
                          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" placeholder="e.g. Cardiology Ward" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Bed Number</label>
                        <input type="text" value={form.bedNumber} onChange={e => setForm({ ...form, bedNumber: e.target.value })}
                          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm" placeholder="e.g. C-05" />
                      </div>
                    </>
                  )}
                </div>
                <div className="pt-2 flex gap-3">
                  <button type="button" onClick={closeModal}
                    className="flex-1 px-4 py-2 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50">Cancel</button>
                  <button type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200">
                    {editingPatient ? 'Save Changes' : 'Add Patient'}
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
