import React from 'react';
import { Users, CalendarCheck, IndianRupee, BedDouble, Plus, Clock, AlertCircle } from 'lucide-react';
import { useHospitalData } from '../../hooks/useHospitalData';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'motion/react';
import { format } from 'date-fns';

export const ReceptionistDashboard = () => {
  const { user } = useAuth();
  const { patients, doctors, appointments, bills, wards } = useHospitalData();

  const today = '2026-11-12';
  const todayApts = appointments.filter(a => a.date === today);
  const scheduledApts = appointments.filter(a => a.status === 'Scheduled');
  const pendingBills = bills.filter(b => b.status === 'Pending');
  const totalPendingAmt = pendingBills.reduce((s, b) => s + (b.totalAmount - b.paidAmount), 0);
  const admittedCount = patients.filter(p => p.status === 'Admitted').length;
  const totalBeds = wards.reduce((s, w) => s + w.totalBeds, 0);
  const occupiedBeds = wards.reduce((s, w) => s + w.occupiedBeds, 0);

  const getStatusColor = (s: string) =>
    s === 'Scheduled' ? 'bg-blue-50 text-blue-600 border-blue-100' :
    s === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
    'bg-red-50 text-red-500 border-red-100';

  const getBillColor = (s: string) =>
    s === 'Paid' ? 'bg-emerald-50 text-emerald-700' :
    s === 'Partial' ? 'bg-amber-50 text-amber-700' :
    'bg-red-50 text-red-700';

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Reception Desk</h1>
        <p className="text-slate-500 mt-1">Welcome, {user?.name} · {format(new Date(), 'EEEE, dd MMMM yyyy')}</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { icon: CalendarCheck, label: "Today's Appointments", value: todayApts.length, sub: `${scheduledApts.length} overall pending`, color: 'bg-blue-600' },
          { icon: Users, label: 'Total Patients', value: patients.length, sub: `${admittedCount} admitted today`, color: 'bg-indigo-600' },
          { icon: IndianRupee, label: 'Pending Payments', value: `₹${(totalPendingAmt / 1000).toFixed(1)}K`, sub: `${pendingBills.length} bills`, color: 'bg-rose-500' },
          { icon: BedDouble, label: 'Bed Status', value: `${occupiedBeds}/${totalBeds}`, sub: 'Occupied / Total', color: 'bg-amber-500' },
        ].map((s, i) => (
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

      {/* Quick actions */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Register Patient', icon: Users, color: 'bg-blue-50 text-blue-600 hover:bg-blue-100', link: '/patients' },
            { label: 'Book Appointment', icon: CalendarCheck, color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100', link: '/appointments' },
            { label: 'Generate Bill', icon: IndianRupee, color: 'bg-amber-50 text-amber-600 hover:bg-amber-100', link: '/billing' },
            { label: 'Ward Status', icon: BedDouble, color: 'bg-violet-50 text-violet-600 hover:bg-violet-100', link: '/wards' },
          ].map((a, i) => (
            <a key={i} href={a.link}
              className={`flex flex-col items-center justify-center p-5 rounded-2xl border border-slate-100 ${a.color} transition-all gap-2 cursor-pointer`}>
              <a.icon className="w-6 h-6" />
              <span className="text-xs font-bold text-center">{a.label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's appointments */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-slate-800">Today's Appointments</h2>
            <span className="text-xs text-slate-400">{todayApts.length} total</span>
          </div>
          {todayApts.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <AlertCircle className="w-10 h-10 mx-auto mb-2 text-slate-200" />
              <p>No appointments today</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayApts.map(a => {
                const pt = patients.find(p => p.id === a.patientId);
                const doc = doctors.find(d => d.id === a.doctorId);
                return (
                  <div key={a.id} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                    <div className="text-center bg-slate-50 rounded-xl p-2 min-w-[48px] border border-slate-100">
                      <Clock className="w-3 h-3 text-slate-400 mx-auto mb-0.5" />
                      <p className="text-xs font-bold text-slate-600">{a.time}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-800">{pt?.name}</p>
                      <p className="text-xs text-slate-500">{doc?.name} · {a.type}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(a.status)}`}>{a.status}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent patients */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-slate-800">Recent Registrations</h2>
            <a href="/patients" className="text-blue-600 text-xs font-semibold hover:underline">View All</a>
          </div>
          <div className="space-y-3">
            {[...patients].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6).map(p => (
              <div key={p.id} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                  {p.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800">{p.name}</p>
                  <p className="text-xs text-slate-500">{p.age}y · {p.disease}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                  p.status === 'Admitted' ? 'bg-red-50 text-red-600' :
                  p.status === 'Outpatient' ? 'bg-blue-50 text-blue-600' :
                  'bg-slate-50 text-slate-500'
                }`}>{p.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending bills */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800">Pending & Partial Bills</h2>
          <a href="/billing" className="text-blue-600 text-xs font-semibold hover:underline">View All Bills</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">Patient</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">Total</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">Paid</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">Due</th>
                <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {bills.filter(b => b.status !== 'Paid').map(b => {
                const pt = patients.find(p => p.id === b.patientId);
                return (
                  <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-semibold text-slate-800">{pt?.name}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">₹{b.totalAmount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-emerald-600 font-medium">₹{b.paidAmount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-red-600 font-bold">₹{(b.totalAmount - b.paidAmount).toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${getBillColor(b.status)}`}>{b.status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

