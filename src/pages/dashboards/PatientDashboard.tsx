import React from 'react';
import { CalendarCheck, FileText, FlaskConical, IndianRupee, Clock, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { useHospitalData } from '../../hooks/useHospitalData';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'motion/react';
import { format } from 'date-fns';

export const PatientDashboard = () => {
  const { user } = useAuth();
  const { patients, doctors, appointments, bills, prescriptions, labReports } = useHospitalData();

  const patientId = user?.refId;
  const me = patients.find(p => p.id === patientId);
  const myAppointments = appointments.filter(a => a.patientId === patientId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const myBills = bills.filter(b => b.patientId === patientId);
  const myPrescriptions = prescriptions.filter(rx => rx.patientId === patientId);
  const myLabReports = labReports.filter(r => r.patientId === patientId);
  const myDoctor = me ? doctors.find(d => d.id === me.assignedDoctorId) : null;
  const totalDue = myBills.reduce((s, b) => s + (b.totalAmount - b.paidAmount), 0);
  const nextApt = myAppointments.find(a => a.status === 'Scheduled');

  const getStatusColor = (s: string) =>
    s === 'Scheduled' ? 'bg-blue-50 text-blue-600 border-blue-100' :
    s === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
    'bg-red-50 text-red-500 border-red-100';

  const getLabColor = (s: string) =>
    s === 'Critical' ? 'bg-red-50 text-red-600' :
    s === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
    'bg-amber-50 text-amber-600';

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Hello, {me?.name || user?.name} 👋</h1>
          <p className="text-slate-500 mt-1">Your health portal — {format(new Date(), 'EEEE, dd MMMM yyyy')}</p>
        </div>
        <div className={`px-4 py-2 rounded-2xl text-sm font-bold border ${
          me?.status === 'Admitted' ? 'bg-red-50 text-red-700 border-red-200' :
          me?.status === 'Outpatient' ? 'bg-blue-50 text-blue-700 border-blue-200' :
          'bg-slate-50 text-slate-600 border-slate-200'
        }`}>{me?.status}</div>
      </div>

      {/* Patient Info Card */}
      {me && (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 rounded-3xl text-white shadow-xl shadow-blue-200/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-bold">
                {me.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold">{me.name}</h2>
                <p className="text-blue-100 text-sm">{me.age} yrs · {me.gender} · Blood: {me.bloodGroup}</p>
                <p className="text-blue-100 text-sm mt-1">📍 {me.address}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 md:text-right">
              <div className="bg-white/15 rounded-2xl p-3">
                <p className="text-blue-100 text-xs">Diagnosis</p>
                <p className="font-bold text-sm">{me.disease}</p>
              </div>
              <div className="bg-white/15 rounded-2xl p-3">
                <p className="text-blue-100 text-xs">Doctor</p>
                <p className="font-bold text-sm">{myDoctor?.name || '—'}</p>
              </div>
              {me.status === 'Admitted' && (
                <div className="bg-white/15 rounded-2xl p-3">
                  <p className="text-blue-100 text-xs">Ward / Bed</p>
                  <p className="font-bold text-sm">{me.ward} · {me.bedNumber}</p>
                </div>
              )}
              <div className="bg-white/15 rounded-2xl p-3">
                <p className="text-blue-100 text-xs">Emergency Contact</p>
                <p className="font-bold text-sm">{me.emergencyContact}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { icon: CalendarCheck, label: 'Appointments', value: myAppointments.length, sub: `${myAppointments.filter(a => a.status === 'Scheduled').length} upcoming`, color: 'bg-blue-600' },
          { icon: FileText, label: 'Prescriptions', value: myPrescriptions.length, sub: 'Active prescriptions', color: 'bg-indigo-600' },
          { icon: FlaskConical, label: 'Lab Reports', value: myLabReports.length, sub: `${myLabReports.filter(r => r.status === 'Critical').length} critical`, color: 'bg-violet-600' },
          { icon: IndianRupee, label: 'Outstanding Due', value: `₹${totalDue.toLocaleString()}`, sub: 'Total pending payment', color: totalDue > 0 ? 'bg-rose-500' : 'bg-emerald-600' },
        ].map((s, i) => (
          <motion.div key={i} whileHover={{ y: -4 }} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
            <div className={`w-10 h-10 ${s.color} rounded-2xl flex items-center justify-center mb-4`}>
              <s.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-slate-500 text-sm">{s.label}</p>
            <p className="text-xl font-bold text-slate-800">{s.value}</p>
            <p className="text-xs text-slate-400">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Next appointment alert */}
      {nextApt && (
        <div className="bg-blue-50 border border-blue-200 rounded-3xl p-5 flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-2xl">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-bold text-blue-800">Upcoming Appointment</p>
            <p className="text-blue-600 text-sm">
              {nextApt.type} with {doctors.find(d => d.id === nextApt.doctorId)?.name} · {nextApt.date} at {nextApt.time}
            </p>
            {nextApt.notes && <p className="text-blue-500 text-xs mt-1">Note: {nextApt.notes}</p>}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent appointments */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-4">My Appointments</h2>
          {myAppointments.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <AlertCircle className="w-10 h-10 mx-auto mb-2 text-slate-200" />
              <p>No appointments yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {myAppointments.slice(0, 5).map(a => {
                const doc = doctors.find(d => d.id === a.doctorId);
                return (
                  <div key={a.id} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                    <div className="text-center bg-slate-50 rounded-xl p-2 min-w-[52px] border border-slate-100">
                      <p className="text-xs font-bold text-slate-500 uppercase">{a.date.split('-')[2]}</p>
                      <p className="text-xs text-slate-400">{format(new Date(a.date), 'MMM')}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-800">{doc?.name}</p>
                      <p className="text-xs text-slate-500">{a.type} · {a.time}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(a.status)}`}>{a.status}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Lab reports */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-4">My Lab Reports</h2>
          {myLabReports.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <FlaskConical className="w-10 h-10 mx-auto mb-2 text-slate-200" />
              <p>No lab reports available</p>
            </div>
          ) : (
            <div className="space-y-3">
              {myLabReports.map(r => (
                <div key={r.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-bold text-slate-800">{r.testName}</p>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getLabColor(r.status)}`}>{r.status}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{r.result}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{r.date} · {r.technicianName}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Prescriptions */}
      {myPrescriptions.length > 0 && (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-5">Active Prescriptions</h2>
          <div className="space-y-5">
            {myPrescriptions.map(rx => {
              const doc = doctors.find(d => d.id === rx.doctorId);
              return (
                <div key={rx.id} className="border border-slate-100 rounded-2xl overflow-hidden">
                  <div className="bg-indigo-50 px-4 py-3 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-800 text-sm">Prescription · {rx.date}</p>
                      <p className="text-xs text-indigo-600">By {doc?.name}</p>
                    </div>
                    {rx.followUpDate && (
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400">Follow-up</p>
                        <p className="text-xs font-bold text-indigo-700">{rx.followUpDate}</p>
                      </div>
                    )}
                  </div>
                  <div className="p-4 space-y-2">
                    {rx.medicines.map((m, i) => (
                      <div key={i} className="flex items-start gap-3 text-xs">
                        <div className="w-2 h-2 rounded-full bg-indigo-400 mt-1 shrink-0" />
                        <div>
                          <span className="font-bold text-slate-800">{m.name}</span>
                          <span className="text-slate-500"> — {m.dosage} · {m.duration} · {m.instructions}</span>
                        </div>
                      </div>
                    ))}
                    {rx.notes && <p className="text-xs text-slate-500 italic mt-2 border-t border-slate-50 pt-2">📝 {rx.notes}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

