import React from 'react';
import { Users, UserRound, CalendarCheck, IndianRupee, TrendingUp, ArrowUpRight, ArrowDownRight, BedDouble, FlaskConical, Star, Quote, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useHospitalData } from '../../hooks/useHospitalData';
import { motion } from 'motion/react';

const weekData = [
  { day: 'Mon', patients: 42, revenue: 68000 },
  { day: 'Tue', patients: 38, revenue: 54000 },
  { day: 'Wed', patients: 55, revenue: 82000 },
  { day: 'Thu', patients: 47, revenue: 71000 },
  { day: 'Fri', patients: 61, revenue: 93000 },
  { day: 'Sat', patients: 35, revenue: 49000 },
  { day: 'Sun', patients: 22, revenue: 31000 },
];

const DEPT_COLORS = ['#2563eb', '#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const StatCard = ({ icon: Icon, label, value, sub, trend, trendVal, color }: any) => (
  <motion.div whileHover={{ y: -4 }} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color}`}><Icon className="w-5 h-5 text-white" /></div>
      {trend && (
        <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}{trendVal}%
        </span>
      )}
    </div>
    <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
    <p className="text-2xl font-bold text-slate-800">{value}</p>
    {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
  </motion.div>
);

export const AdminDashboard = () => {
  const { patients, doctors, appointments, bills, wards, labReports, feedbacks } = useHospitalData();

  const totalRevenue = bills.reduce((s, b) => s + b.paidAmount, 0);
  const pendingRevenue = bills.reduce((s, b) => s + (b.totalAmount - b.paidAmount), 0);
  const totalBeds = wards.reduce((s, w) => s + w.totalBeds, 0);
  const occupiedBeds = wards.reduce((s, w) => s + w.occupiedBeds, 0);
  const occupancyPct = Math.round((occupiedBeds / totalBeds) * 100);
  const criticalLabs = labReports.filter(r => r.status === 'Critical').length;
  const todayApts = appointments.filter(a => a.date === '2026-11-12').length;

  const deptData = doctors.map(d => ({
    name: d.specialization,
    value: patients.filter(p => p.assignedDoctorId === d.id).length,
  })).filter(x => x.value > 0);

  const recentActivity = [
    { icon: AlertTriangle, text: 'Ravi Shankar Rao admitted to ICU-02 — Cardiac emergency', time: '2 hrs ago', color: 'bg-red-100 text-red-600' },
    { icon: CalendarCheck, text: 'Arjun Mehta appointment completed with Dr. Rajesh Kumar', time: '3 hrs ago', color: 'bg-emerald-100 text-emerald-600' },
    { icon: IndianRupee, text: 'Invoice ₹30,500 generated for Meenakshi Sundaram', time: '4 hrs ago', color: 'bg-amber-100 text-amber-600' },
    { icon: Users, text: 'New patient Swati Joshi registered by Sunita Verma', time: '5 hrs ago', color: 'bg-blue-100 text-blue-600' },
    { icon: FlaskConical, text: 'Critical lab report flagged for Manish Tiwari (HbA1c)', time: '6 hrs ago', color: 'bg-red-100 text-red-600' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1">Apollo Multispeciality Hospital — Overview & Analytics</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-emerald-600 flex items-center gap-2 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          All Systems Operational
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard icon={Users} label="Total Patients" value={patients.length} sub={`${patients.filter(p => p.status === 'Admitted').length} admitted`} trend="up" trendVal="12" color="bg-blue-600" />
        <StatCard icon={UserRound} label="Medical Staff" value={doctors.length} sub="8 specializations" trend="up" trendVal="4" color="bg-indigo-600" />
        <StatCard icon={CalendarCheck} label="Today's Appointments" value={todayApts} sub={`${appointments.filter(a => a.status === 'Scheduled').length} pending`} trend="up" trendVal="8" color="bg-emerald-600" />
        <StatCard icon={BedDouble} label="Bed Occupancy" value={`${occupancyPct}%`} sub={`${occupiedBeds}/${totalBeds} beds`} trend="up" trendVal="6" color="bg-amber-500" />
        <StatCard icon={IndianRupee} label="Revenue Collected" value={`₹${(totalRevenue / 1000).toFixed(0)}K`} sub="This month" trend="up" trendVal="18" color="bg-violet-600" />
        <StatCard icon={TrendingUp} label="Pending Dues" value={`₹${(pendingRevenue / 1000).toFixed(0)}K`} sub="Across all patients" trend="down" trendVal="5" color="bg-rose-500" />
        <StatCard icon={FlaskConical} label="Critical Reports" value={criticalLabs} sub="Needs immediate action" color="bg-red-600" />
        <StatCard icon={Star} label="Avg Rating" value="4.8 / 5" sub="Patient satisfaction" trend="up" trendVal="2" color="bg-teal-600" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-800">Weekly Patient Inflow & Revenue</h2>
            <span className="text-xs text-slate-400 font-medium">Nov 6 – Nov 12, 2026</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weekData}>
                <defs>
                  <linearGradient id="gPatients" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,.1)' }} />
                <Area type="monotone" dataKey="patients" stroke="#2563eb" strokeWidth={2.5} fill="url(#gPatients)" name="Patients" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Department Load</h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={deptData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                  {deptData.map((_, i) => <Cell key={i} fill={DEPT_COLORS[i % DEPT_COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 space-y-1.5">
            {deptData.slice(0, 5).map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: DEPT_COLORS[i] }} />
                  <span className="text-slate-600 truncate max-w-[120px]">{d.name}</span>
                </div>
                <span className="font-bold text-slate-800">{d.value} pts</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ward Status + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-5">Recent System Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((act, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-md border border-transparent hover:border-slate-100 transition-all">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${act.color}`}>
                  <act.icon className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-700 font-medium">{act.text}</p>
                  <p className="text-xs text-slate-400">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-5">Ward Occupancy</h2>
          <div className="space-y-3">
            {wards.slice(0, 6).map(w => {
              const pct = Math.round((w.occupiedBeds / w.totalBeds) * 100);
              const isHigh = pct >= 80;
              return (
                <div key={w.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-700">{w.name}</span>
                    <span className={`font-bold ${isHigh ? 'text-red-600' : 'text-slate-500'}`}>{w.occupiedBeds}/{w.totalBeds}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${isHigh ? 'bg-red-500' : pct >= 60 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Feedback */}
      <div className="bg-white/40 backdrop-blur-sm rounded-3xl p-6 border border-white/20 shadow-inner">
        <h2 className="text-xl font-bold text-slate-800 mb-5">Community Feedback</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {feedbacks.slice(0, 6).map((f, i) => (
            <motion.div key={f.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="bg-white/90 p-5 rounded-2xl border border-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <img src={f.imageUrl} alt={f.userName} className="w-10 h-10 rounded-xl object-cover border-2 border-white shadow" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{f.userName}</h4>
                  <p className="text-blue-600 text-[10px] font-bold uppercase tracking-wider">{f.userRole}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className={`w-3 h-3 ${j < f.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                ))}
              </div>
              <p className="text-slate-600 text-xs leading-relaxed italic">"{f.comment}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

