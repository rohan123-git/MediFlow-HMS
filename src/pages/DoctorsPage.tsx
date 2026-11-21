import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, Phone, Mail, Briefcase, GraduationCap, Star, Clock, IndianRupee } from 'lucide-react';
import { useHospitalData } from '../hooks/useHospitalData';
import { useAuth } from '../context/AuthContext';
import { Doctor } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const DoctorsPage = () => {
  const { user } = useAuth();
  const { doctors, patients, addDoctor, updateDoctor, deleteDoctor } = useHospitalData();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);

  const canEdit = user?.role === 'admin';

  const filtered = doctors.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.specialization.toLowerCase().includes(search.toLowerCase()) ||
    d.department.toLowerCase().includes(search.toLowerCase())
  );

  const emptyForm = { name: '', specialization: '', experience: '', contact: '', email: '', qualification: '', department: '', schedule: '', consultationFee: '', rating: '4.5' };
  const [form, setForm] = useState<any>(emptyForm);

  const openModal = (d?: Doctor) => {
    if (d) {
      setEditingDoctor(d);
      setForm({ ...d, experience: d.experience.toString(), consultationFee: d.consultationFee.toString(), rating: d.rating.toString() });
    } else {
      setEditingDoctor(null);
      setForm(emptyForm);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => { setIsModalOpen(false); setEditingDoctor(null); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = { ...form, experience: parseInt(form.experience), consultationFee: parseFloat(form.consultationFee), rating: parseFloat(form.rating) };
    if (editingDoctor) updateDoctor(editingDoctor.id, data);
    else addDoctor(data);
    closeModal();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Doctor Management</h1>
          <p className="text-slate-500">Medical staff and specializations</p>
        </div>
        {canEdit && (
          <button onClick={() => openModal()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-indigo-200 transition-all">
            <Plus className="w-5 h-5" />Add Doctor
          </button>
        )}
      </div>

      {/* Search */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search by name, specialization or department..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20" />
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(d => {
          const myPatients = patients.filter(p => p.assignedDoctorId === d.id).length;
          return (
            <motion.div layout key={d.id} whileHover={{ y: -4 }}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xl">
                    {d.name.split(' ').pop()?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{d.name}</h3>
                    <p className="text-indigo-600 text-xs font-semibold">{d.specialization}</p>
                  </div>
                </div>
                {canEdit && (
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openModal(d)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><Edit2 className="w-3.5 h-3.5" /></button>
                    <button onClick={() => deleteDoctor(d.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                )}
              </div>

              <div className="space-y-2.5 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <GraduationCap className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-xs truncate">{d.qualification}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Briefcase className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-xs">{d.experience} yrs · {d.department}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-xs">{d.schedule}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-xs">{d.contact}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-xs truncate">{d.email}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-bold text-slate-800">{d.rating}</span>
                  <span className="text-xs text-slate-400 ml-1">· {myPatients} patients</span>
                </div>
                <div className="flex items-center gap-1 text-emerald-700 font-bold text-sm">
                  <IndianRupee className="w-3.5 h-3.5" />
                  <span>{d.consultationFee.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeModal} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center shrink-0">
                <h2 className="text-xl font-bold text-slate-800">{editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}</h2>
                <button onClick={closeModal} className="p-2 hover:bg-slate-100 rounded-full"><X className="w-5 h-5 text-slate-400" /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name *', field: 'name', type: 'text', span: 2 },
                    { label: 'Specialization *', field: 'specialization', type: 'text', span: 1 },
                    { label: 'Department *', field: 'department', type: 'text', span: 1 },
                    { label: 'Qualification *', field: 'qualification', type: 'text', span: 2 },
                    { label: 'Experience (Years)', field: 'experience', type: 'number', span: 1 },
                    { label: 'Consultation Fee (₹)', field: 'consultationFee', type: 'number', span: 1 },
                    { label: 'Contact *', field: 'contact', type: 'tel', span: 1 },
                    { label: 'Email *', field: 'email', type: 'email', span: 1 },
                    { label: 'Schedule', field: 'schedule', type: 'text', span: 2 },
                    { label: 'Rating (0-5)', field: 'rating', type: 'number', span: 1 },
                  ].map(f => (
                    <div key={f.field} className={f.span === 2 ? 'col-span-2' : ''}>
                      <label className="block text-sm font-medium text-slate-700 mb-1">{f.label}</label>
                      <input type={f.type} required={f.label.includes('*')} value={form[f.field]}
                        onChange={e => setForm({ ...form, [f.field]: e.target.value })}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm focus:ring-2 focus:ring-indigo-500/20" />
                    </div>
                  ))}
                </div>
                <div className="pt-2 flex gap-3">
                  <button type="button" onClick={closeModal}
                    className="flex-1 px-4 py-2 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-slate-50">Cancel</button>
                  <button type="submit"
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200">
                    {editingDoctor ? 'Save Changes' : 'Add Doctor'}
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
