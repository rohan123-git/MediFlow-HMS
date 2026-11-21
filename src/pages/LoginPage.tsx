import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Eye, EyeOff, AlertCircle, Heart, Shield, Stethoscope, User, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const ROLES: { key: UserRole; label: string; icon: React.ElementType; desc: string }[] = [
  { key: 'admin',        label: 'Admin',         icon: Shield,      desc: 'System administrator' },
  { key: 'doctor',       label: 'Doctor',        icon: Stethoscope, desc: 'Medical professional' },
  { key: 'receptionist', label: 'Receptionist',  icon: Users,       desc: 'Front desk staff' },
  { key: 'patient',      label: 'Patient',       icon: User,        desc: 'Patient portal' },
];

export const LoginPage = () => {
  const [role, setRole]         = useState<UserRole>('admin');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd]   = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [touched, setTouched]   = useState({ email: false, password: false });

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRoleChange = (r: UserRole) => {
    setRole(r);
    setError('');
    setEmail('');
    setPassword('');
    setTouched({ email: false, password: false });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!email || !password) return;

    setLoading(true);
    setError('');

    // small delay so it feels like a real auth call
    await new Promise(r => setTimeout(r, 800));

    const result = login(email.trim(), password);
    setLoading(false);

    if (result.success) {
      navigate('/');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  const emailEmpty    = touched.email    && !email;
  const passwordEmpty = touched.password && !password;

  const selectedRole = ROLES.find(r => r.key === role)!;
  const RoleIcon = selectedRole.icon;

  return (
    <div className="min-h-screen flex">

      {/* ── Left panel ── */}
      <div className="hidden lg:flex lg:w-[55%] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 flex-col justify-between p-12 relative overflow-hidden">
        {/* subtle pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '36px 36px',
          }}
        />

        {/* Top: logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-white text-xl font-bold tracking-tight">MediFlow</span>
          </div>
          <p className="text-blue-200 text-sm pl-[52px]">Multispeciality Hospital</p>
        </div>

        {/* Middle: headline */}
        <div className="relative z-10 max-w-sm">
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Healthcare,<br />streamlined for<br />everyone.
          </h2>
          <p className="text-blue-200 text-base leading-relaxed">
            One unified platform for doctors, patients, administrators and front-desk staff — 
            designed to make hospital management effortless.
          </p>

          {/* feature pills */}
          <div className="mt-8 flex flex-wrap gap-3">
            {['Patient Records', 'Appointments', 'Lab Reports', 'Prescriptions', 'Billing', 'Ward Management'].map(f => (
              <span key={f} className="px-3 py-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-medium rounded-full border border-white/20">
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom: stats bar */}
        <div className="relative z-10 grid grid-cols-3 gap-6">
          {[
            { n: '12+', label: 'Specializations' },
            { n: '500+', label: 'Patients Served' },
            { n: '99.9%', label: 'Uptime' },
          ].map(s => (
            <div key={s.label}>
              <p className="text-2xl font-bold text-white">{s.n}</p>
              <p className="text-blue-300 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right panel ── */}
      <div className="flex-1 flex items-center justify-center bg-slate-50 p-6">
        <div className="w-full max-w-sm">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="text-slate-800 font-bold text-lg">MediFlow</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 mb-1">Sign in</h1>
          <p className="text-slate-500 text-sm mb-7">Enter your credentials to access your account.</p>

          {/* Role tabs */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">I am a</p>
            <div className="grid grid-cols-4 gap-2">
              {ROLES.map(r => {
                const Icon = r.icon;
                const active = role === r.key;
                return (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() => handleRoleChange(r.key)}
                    className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border-2 transition-all text-center
                      ${active
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span className="text-[11px] font-semibold leading-tight">{r.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  onBlur={() => setTouched(t => ({ ...t, email: true }))}
                  placeholder="you@example.com"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm bg-white outline-none transition-all
                    ${emailEmpty
                      ? 'border-red-400 ring-1 ring-red-400 focus:border-red-400'
                      : 'border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                    } text-slate-900 placeholder:text-slate-400`}
                />
              </div>
              {emailEmpty && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> Email is required.
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                  onClick={() => setError('Password reset is handled by your administrator.')}
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="password"
                  type={showPwd ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  onBlur={() => setTouched(t => ({ ...t, password: true }))}
                  placeholder="Enter your password"
                  className={`w-full pl-10 pr-11 py-2.5 rounded-xl border text-sm bg-white outline-none transition-all
                    ${passwordEmpty
                      ? 'border-red-400 ring-1 ring-red-400 focus:border-red-400'
                      : 'border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
                    } text-slate-900 placeholder:text-slate-400`}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {passwordEmpty && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> Password is required.
                </p>
              )}
            </div>

            {/* Auth error */}
            {error && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 mt-2 shadow-sm"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Verifying…
                </>
              ) : (
                `Sign in as ${selectedRole.label}`
              )}
            </button>
          </form>

          {/* footer */}
          <p className="text-center text-xs text-slate-400 mt-8">
            © 2026 MediFlow Hospital. All rights reserved.
          </p>
          <p className="text-center text-xs text-slate-400 mt-1">
            For account access, contact your system administrator.
          </p>
        </div>
      </div>
    </div>
  );
};
