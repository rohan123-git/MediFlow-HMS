import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserRound, CalendarCheck, ReceiptText,
  LogOut, Hospital, FlaskConical, FileText, BedDouble, Shield,
  Stethoscope, User as UserIcon, Users as UsersIcon
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const NAV_BY_ROLE: Record<UserRole, { icon: any; label: string; path: string }[]> = {
  admin: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Users, label: 'Patients', path: '/patients' },
    { icon: UserRound, label: 'Doctors', path: '/doctors' },
    { icon: CalendarCheck, label: 'Appointments', path: '/appointments' },
    { icon: FlaskConical, label: 'Lab Reports', path: '/lab-reports' },
    { icon: FileText, label: 'Prescriptions', path: '/prescriptions' },
    { icon: BedDouble, label: 'Wards', path: '/wards' },
    { icon: ReceiptText, label: 'Billing', path: '/billing' },
  ],
  doctor: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Users, label: 'My Patients', path: '/patients' },
    { icon: CalendarCheck, label: 'Appointments', path: '/appointments' },
    { icon: FileText, label: 'Prescriptions', path: '/prescriptions' },
    { icon: FlaskConical, label: 'Lab Reports', path: '/lab-reports' },
    { icon: BedDouble, label: 'Wards', path: '/wards' },
  ],
  receptionist: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Users, label: 'Patients', path: '/patients' },
    { icon: CalendarCheck, label: 'Appointments', path: '/appointments' },
    { icon: BedDouble, label: 'Wards', path: '/wards' },
    { icon: ReceiptText, label: 'Billing', path: '/billing' },
  ],
  patient: [
    { icon: LayoutDashboard, label: 'My Dashboard', path: '/' },
    { icon: CalendarCheck, label: 'Appointments', path: '/appointments' },
    { icon: FileText, label: 'Prescriptions', path: '/prescriptions' },
    { icon: FlaskConical, label: 'Lab Reports', path: '/lab-reports' },
    { icon: ReceiptText, label: 'My Bills', path: '/billing' },
  ],
};

const ROLE_META: Record<UserRole, { label: string; icon: any; gradient: string }> = {
  admin: { label: 'Administrator', icon: Shield, gradient: 'from-violet-600 to-purple-700' },
  doctor: { label: 'Doctor', icon: Stethoscope, gradient: 'from-blue-600 to-indigo-700' },
  patient: { label: 'Patient', icon: UserIcon, gradient: 'from-emerald-600 to-teal-700' },
  receptionist: { label: 'Receptionist', icon: UsersIcon, gradient: 'from-amber-500 to-orange-600' },
};

export const Sidebar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  if (!user) return null;

  const navItems = NAV_BY_ROLE[user.role];
  const meta = ROLE_META[user.role];
  const MetaIcon = meta.icon;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-white/50 backdrop-blur-xl border-r border-white/20 flex flex-col h-screen sticky top-0 z-20 shrink-0">
      {/* Logo */}
      <div className="p-5 flex items-center gap-3 border-b border-slate-100/50">
        <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
          <Hospital className="text-white w-5 h-5" />
        </div>
        <div>
          <span className="font-bold text-lg text-slate-800 tracking-tight">MediFlow</span>
          <p className="text-[10px] text-slate-400 font-medium">Hospital Management</p>
        </div>
      </div>

      {/* Role badge */}
      <div className={`mx-4 mt-4 p-3 rounded-2xl bg-gradient-to-r ${meta.gradient} text-white flex items-center gap-3`}>
        <MetaIcon className="w-4 h-4 shrink-0" />
        <div className="min-w-0">
          <p className="font-bold text-sm truncate">{user.name}</p>
          <p className="text-white/70 text-[10px] font-medium">{meta.label}</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(item => (
          <NavLink
            key={item.path + item.label}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group text-sm font-medium',
              isActive
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                : 'text-slate-500 hover:bg-white/60 hover:text-slate-900'
            )}
          >
            <item.icon className="w-4 h-4 shrink-0" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-100/50">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-2.5 text-slate-500 hover:text-red-600 hover:bg-red-50/60 rounded-xl transition-all font-medium text-sm"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};
