import React from 'react';
import { useAuth } from '../context/AuthContext';
import { AdminDashboard } from './dashboards/AdminDashboard';
import { DoctorDashboard } from './dashboards/DoctorDashboard';
import { PatientDashboard } from './dashboards/PatientDashboard';
import { ReceptionistDashboard } from './dashboards/ReceptionistDashboard';

export const Dashboard = () => {
  const { user } = useAuth();
  if (!user) return null;
  if (user.role === 'admin') return <AdminDashboard />;
  if (user.role === 'doctor') return <DoctorDashboard />;
  if (user.role === 'patient') return <PatientDashboard />;
  if (user.role === 'receptionist') return <ReceptionistDashboard />;
  return null;
};
