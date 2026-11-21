import React from 'react';
import { CalendarCheck, Users, FlaskConical, FileText, Clock, CheckCircle2, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { useHospitalData } from '../../hooks/useHospitalData';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'motion/react';
import { format } from 'date-fns';

const getStatusColor = (status: string) => {
  if (status === 'Scheduled') return 'bg-blue-50 text-blue-600 border-blue-100';
  if (status === 'Completed') return 'bg-emerald-50 text-emerald-600 border-emerald-100';
  if (status === 'Cancelled') return 'bg-red-50 text-red-500 border-red-100';
  return 'bg-slate-50 text-slate-600 border-slate-100';
};

export const DoctorDashboard = () => {
  const { user } = useAuth();
  const { patients, appointments, prescriptions, labReports } = useHospitalData();

  const doctorId = user?.refId;
  const myPatients = patients.filter(p => p.assignedDoctorId === doctorId);
  const myAppointments = appointments.filter(a => a.doctorId === doctorId);
  const myPrescriptions = prescriptions.filter(rx => rx.doctorId === doctorId);
  const myLabReports = labReports.filter(r => r.doctorId === doctorId);

  const todayApts = myAppointments.filter(a => a.date === '2026-11-12' && a.status === 'Scheduled');
  const criticalReports = myLabReports.filter(r => r.status === 'Critical');
  const admittedPatients = myPatients.filter(p => p.status === 'Admitted');

  const stats = [
    { icon: Users, label: 'My Patients', value: myPatients.length, sub: `${admittedPatients.length} admitted`, color: 'bg-blue-600' },
    { icon: CalendarCheck, label: "Today's Appointments", value: todayApts.length, sub: 'Scheduled', color: 'bg-emerald-600' },
    { icon: FileText, label: 'Prescriptions Issued', value: myPrescriptions.length, sub: 'Total', color: 'bg-indigo-600' },
    { icon: FlaskConical, label: 'Critical Reports', value: criticalReports.length, sub: 'Needs attention', color: criticalReports.length > 0 ? 'bg-red-600' : 'bg-slate-400' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Welcome, {user?.name}</h1>
        <p className="text-slate-500 mt-1">Here's your clinical overview for today — {format(new Date(), 'EEEE, dd MMMM yyyy')}</p>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <motion.div key={i} whileHover={{ y: -4 }} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
            <div className={`w-10 h-10 ${s.color} rounded-2xl flex items-center justify-center mb-4`}>
              <s.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-slate-500 text-sm">{s.label}</p>
            <p className="text-2xl font-bold text-slate-800">{s.value}</p>
            <p className="text-xs text-slate-400">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Critical Alerts */}
      {criticalReports.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-3xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h2 className="font-bold text-red-800">Critical Lab Reports — Immediate Attention Required</h2>
          </div>
          <div className="space-y-2">
            {criticalReports.map(r => {
              const pt = patients.find(p => p.id === r.patientId);
              return (
                <div key={r.id} className="flex items-center justify-between bg-white rounded-2xl p-3 border border-red-100">
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{r.testName}</p>
                    <p className="text-xs text-slate-500">Patient: {pt?.name} · {r.date}</p>
                  </div>
                  <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">CRITICAL</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's appointments */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-bold text-slate-800">Today's Schedule</h2>
            <span className="text-xs text-slate-400 font-medium">{todayApts.length} upcoming</span>
          </div>
          {todayApts.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <CheckCircle2 className="w-10 h-10 mx-auto mb-2 text-slate-200" />
              <p className="font-medium">No appointments today</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayApts.map(a => {
                const pt = patients.find(p => p.id === a.patientId);
                return (
                  <div key={a.id} className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 hover:bg-blue-50 transition-colors group">
                    <div className="text-center min-w-[52px] bg-white rounded-xl p-2 border border-slate-100">
                      <p className="text-xs font-bold text-slate-400 uppercase">{a.time.split(':')[0]}:{a.time.split(':')[1]}</p>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-800 text-sm">{pt?.name}</p>
                      <p className="text-xs text-slate-500">{a.type} · {pt?.disease}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(a.status)}`}>{a.status}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Admitted patients */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-bold text-slate-800">My Admitted Patients</h2>
            <span className="text-xs text-slate-400 font-medium">{admittedPatients.length} in ward</span>
          </div>
          {admittedPatients.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <Users className="w-10 h-10 mx-auto mb-2 text-slate-200" />
              <p className="font-medium">No admitted patients</p>
            </div>
          ) : (
            <div className="space-y-3">
              {admittedPatients.map(p => (
                <div key={p.id} className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50 transition-colors">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                    {p.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-800 text-sm">{p.name}</p>
                    <p className="text-xs text-slate-500">Bed {p.bedNumber} · {p.disease}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400">Admitted</p>
                    <p className="text-xs font-bold text-slate-600">{p.admittedOn}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent appointments */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h2 className="text-lg font-bold text-slate-800 mb-5">Recent Appointments</h2>
        <div className="space-y-3">
          {myAppointments.slice(0, 6).map(a => {
            const pt = patients.find(p => p.id === a.patientId);
            return (
              <div key={a.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                    {pt?.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{pt?.name}</p>
                    <p className="text-xs text-slate-500">{a.type} · {a.date} at {a.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(a.status)}`}>{a.status}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-200 group-hover:text-blue-600 transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

