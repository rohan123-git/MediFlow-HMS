import React, { useState } from 'react';
import { Bell, Search, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';
import { MOCK_NOTIFICATIONS } from '../mockData';
import { motion, AnimatePresence } from 'motion/react';

const ROLE_COLOR: Record<UserRole, string> = {
  admin: 'from-violet-500 to-purple-600',
  doctor: 'from-blue-500 to-indigo-600',
  patient: 'from-emerald-500 to-teal-600',
  receptionist: 'from-amber-400 to-orange-500',
};

const ROLE_LABEL: Record<UserRole, string> = {
  admin: 'Hospital Administrator',
  doctor: 'Medical Doctor',
  patient: 'Patient',
  receptionist: 'Receptionist',
};

export const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotifs, setShowNotifs] = useState(false);

  if (!user) return null;

  const userNotifs = MOCK_NOTIFICATIONS.filter(n => n.targetRole === 'all' || n.targetRole === user.role);
  const unread = userNotifs.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const notifTypeColor = (t: string) =>
    t === 'error' ? 'bg-red-100 text-red-600' :
    t === 'warning' ? 'bg-amber-100 text-amber-600' :
    t === 'success' ? 'bg-emerald-100 text-emerald-600' :
    'bg-blue-100 text-blue-600';

  return (
    <header className="h-16 bg-white/50 backdrop-blur-xl border-b border-white/20 flex items-center justify-between px-6 sticky top-0 z-10">
      {/* Search */}
      <div className="flex items-center gap-3 bg-white/60 px-4 py-2 rounded-full border border-white/30 w-72 shadow-sm">
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          type="text"
          placeholder="Search patients, records..."
          className="bg-transparent border-none outline-none text-sm w-full text-slate-600 placeholder:text-slate-400"
        />
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors bg-white/60 rounded-xl border border-white/30 shadow-sm"
          >
            <Bell className="w-5 h-5" />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {unread}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifs && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl border border-slate-100 shadow-2xl z-50 overflow-hidden"
                >
                  <div className="p-4 border-b border-slate-50">
                    <h3 className="font-bold text-slate-800 text-sm">Notifications</h3>
                    {unread > 0 && <p className="text-xs text-slate-400">{unread} unread</p>}
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {userNotifs.map(n => (
                      <div key={n.id} className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors ${!n.read ? 'bg-blue-50/40' : ''}`}>
                        <div className="flex items-start gap-3">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${notifTypeColor(n.type)}`}>
                            <Bell className="w-3 h-3" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-800">{n.title}</p>
                            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{n.message}</p>
                            <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                          </div>
                          {!n.read && <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1" />}
                        </div>
                      </div>
                    ))}
                    {userNotifs.length === 0 && (
                      <div className="text-center py-8 text-slate-400 text-sm">No notifications</div>
                    )}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* User profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200/50">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-800 leading-tight">{user.name}</p>
            <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">{ROLE_LABEL[user.role]}</p>
          </div>
          <div className={`w-9 h-9 bg-gradient-to-br ${ROLE_COLOR[user.role]} rounded-xl flex items-center justify-center text-white font-bold shadow-lg text-sm`}>
            {user.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};
