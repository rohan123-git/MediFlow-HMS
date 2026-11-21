import React from 'react';
import { BedDouble, Users, AlertTriangle } from 'lucide-react';
import { useHospitalData } from '../hooks/useHospitalData';
import { motion } from 'motion/react';

const WARD_TYPE_COLOR: Record<string, string> = {
  ICU: 'bg-red-100 text-red-700',
  Emergency: 'bg-orange-100 text-orange-700',
  Private: 'bg-purple-100 text-purple-700',
  'Semi-Private': 'bg-indigo-100 text-indigo-700',
  General: 'bg-blue-100 text-blue-700',
};

export const WardsPage = () => {
  const { wards, patients } = useHospitalData();
  const totalBeds = wards.reduce((s, w) => s + w.totalBeds, 0);
  const occupiedBeds = wards.reduce((s, w) => s + w.occupiedBeds, 0);
  const availableBeds = totalBeds - occupiedBeds;

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Ward & Bed Management</h1>
        <p className="text-slate-500">Real-time occupancy across all hospital wards</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-5">
        {[
          { label: 'Total Beds', value: totalBeds, color: 'bg-blue-600', icon: BedDouble },
          { label: 'Occupied', value: occupiedBeds, color: 'bg-rose-500', icon: Users },
          { label: 'Available', value: availableBeds, color: 'bg-emerald-600', icon: BedDouble },
        ].map((s, i) => (
          <motion.div key={i} whileHover={{ y: -4 }} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`${s.color} p-3 rounded-2xl`}>
              <s.icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-slate-500 text-sm">{s.label}</p>
              <p className="text-2xl font-bold text-slate-800">{s.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Ward Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {wards.map(w => {
          const pct = Math.round((w.occupiedBeds / w.totalBeds) * 100);
          const isHigh = pct >= 80;
          const isMed = pct >= 60 && pct < 80;
          const wardPatients = patients.filter(p => p.ward === w.name && p.status === 'Admitted');

          return (
            <motion.div layout key={w.id} whileHover={{ y: -4 }}
              className={`bg-white p-6 rounded-3xl border shadow-sm transition-all ${isHigh ? 'border-red-200 shadow-red-50' : 'border-slate-100'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">{w.name}</h3>
                  <p className="text-slate-400 text-xs mt-0.5">Floor {w.floor} · {w.incharge}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${WARD_TYPE_COLOR[w.type] || 'bg-slate-100 text-slate-600'}`}>
                    {w.type}
                  </span>
                  {isHigh && (
                    <span className="flex items-center gap-1 text-[10px] text-red-600 font-bold">
                      <AlertTriangle className="w-3 h-3" /> Near Full
                    </span>
                  )}
                </div>
              </div>

              {/* Occupancy bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-500 font-medium">Occupancy</span>
                  <span className={`font-bold ${isHigh ? 'text-red-600' : isMed ? 'text-amber-600' : 'text-emerald-600'}`}>{pct}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${isHigh ? 'bg-red-500' : isMed ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${pct}%` }} />
                </div>
                <div className="flex justify-between text-xs mt-1.5 text-slate-400">
                  <span>{w.occupiedBeds} occupied</span>
                  <span>{w.totalBeds - w.occupiedBeds} available</span>
                </div>
              </div>

              {/* Bed grid */}
              <div className="grid grid-cols-5 gap-1.5 mb-4">
                {[...Array(w.totalBeds)].map((_, i) => (
                  <div key={i}
                    className={`h-6 rounded-md transition-colors ${i < w.occupiedBeds
                      ? isHigh ? 'bg-red-400' : isMed ? 'bg-amber-400' : 'bg-emerald-400'
                      : 'bg-slate-100'}`}
                  />
                ))}
              </div>

              {/* Patients in this ward */}
              {wardPatients.length > 0 && (
                <div className="pt-4 border-t border-slate-50">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2">Admitted Patients</p>
                  <div className="space-y-1.5">
                    {wardPatients.map(p => (
                      <div key={p.id} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-[10px]">
                            {p.name.charAt(0)}
                          </div>
                          <span className="font-medium text-slate-700">{p.name}</span>
                        </div>
                        <span className="text-slate-400">Bed {p.bedNumber}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

