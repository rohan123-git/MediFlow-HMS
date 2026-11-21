import React, { useState, useEffect } from 'react';
import { Patient, Doctor, Appointment, Bill, Feedback, Prescription, LabReport, Ward } from '../types';
import {
  MOCK_PATIENTS, MOCK_DOCTORS, MOCK_APPOINTMENTS, MOCK_FEEDBACKS,
  MOCK_BILLS, MOCK_PRESCRIPTIONS, MOCK_LAB_REPORTS, MOCK_WARDS,
} from '../mockData';

const load = <T,>(key: string, fallback: T): T => {
  try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : fallback; } catch { return fallback; }
};

export const useHospitalData = () => {
  const [patients, setPatients] = useState<Patient[]>(() => load('mf_patients', MOCK_PATIENTS));
  const [doctors, setDoctors] = useState<Doctor[]>(() => load('mf_doctors', MOCK_DOCTORS));
  const [appointments, setAppointments] = useState<Appointment[]>(() => load('mf_appointments', MOCK_APPOINTMENTS));
  const [bills, setBills] = useState<Bill[]>(() => load('mf_bills', MOCK_BILLS));
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(() => load('mf_prescriptions', MOCK_PRESCRIPTIONS));
  const [labReports, setLabReports] = useState<LabReport[]>(() => load('mf_labreports', MOCK_LAB_REPORTS));
  const [wards, setWards] = useState<Ward[]>(() => load('mf_wards', MOCK_WARDS));
  const [feedbacks] = useState<Feedback[]>(MOCK_FEEDBACKS);

  useEffect(() => { localStorage.setItem('mf_patients', JSON.stringify(patients)); }, [patients]);
  useEffect(() => { localStorage.setItem('mf_doctors', JSON.stringify(doctors)); }, [doctors]);
  useEffect(() => { localStorage.setItem('mf_appointments', JSON.stringify(appointments)); }, [appointments]);
  useEffect(() => { localStorage.setItem('mf_bills', JSON.stringify(bills)); }, [bills]);
  useEffect(() => { localStorage.setItem('mf_prescriptions', JSON.stringify(prescriptions)); }, [prescriptions]);
  useEffect(() => { localStorage.setItem('mf_labreports', JSON.stringify(labReports)); }, [labReports]);
  useEffect(() => { localStorage.setItem('mf_wards', JSON.stringify(wards)); }, [wards]);

  // Patients
  const addPatient = (p: Omit<Patient, 'id' | 'createdAt'>) =>
    setPatients(prev => [...prev, { ...p, id: `p${Date.now()}`, createdAt: new Date().toISOString() }]);
  const updatePatient = (id: string, u: Partial<Patient>) =>
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...u } : p));
  const deletePatient = (id: string) =>
    setPatients(prev => prev.filter(p => p.id !== id));

  // Doctors
  const addDoctor = (d: Omit<Doctor, 'id'>) =>
    setDoctors(prev => [...prev, { ...d, id: `d${Date.now()}` }]);
  const updateDoctor = (id: string, u: Partial<Doctor>) =>
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, ...u } : d));
  const deleteDoctor = (id: string) =>
    setDoctors(prev => prev.filter(d => d.id !== id));

  // Appointments
  const bookAppointment = (a: Omit<Appointment, 'id'>) =>
    setAppointments(prev => [...prev, { ...a, id: `a${Date.now()}` }]);
  const updateAppointment = (id: string, u: Partial<Appointment>) =>
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...u } : a));
  const updateAppointmentStatus = (id: string, status: Appointment['status']) =>
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  const deleteAppointment = (id: string) =>
    setAppointments(prev => prev.filter(a => a.id !== id));

  // Bills
  const generateBill = (b: Omit<Bill, 'id' | 'date'>) => {
    const nb: Bill = { ...b, id: `b${Date.now()}`, date: new Date().toISOString() };
    setBills(prev => [...prev, nb]);
    return nb;
  };
  const updateBill = (id: string, u: Partial<Bill>) =>
    setBills(prev => prev.map(b => b.id === id ? { ...b, ...u } : b));

  // Prescriptions
  const addPrescription = (rx: Omit<Prescription, 'id'>) =>
    setPrescriptions(prev => [...prev, { ...rx, id: `rx${Date.now()}` }]);

  // Lab Reports
  const addLabReport = (lr: Omit<LabReport, 'id'>) =>
    setLabReports(prev => [...prev, { ...lr, id: `lr${Date.now()}` }]);
  const updateLabReport = (id: string, u: Partial<LabReport>) =>
    setLabReports(prev => prev.map(r => r.id === id ? { ...r, ...u } : r));

  // Wards
  const updateWard = (id: string, u: Partial<Ward>) =>
    setWards(prev => prev.map(w => w.id === id ? { ...w, ...u } : w));

  return {
    patients, doctors, appointments, bills, prescriptions, labReports, wards, feedbacks,
    addPatient, updatePatient, deletePatient,
    addDoctor, updateDoctor, deleteDoctor,
    bookAppointment, updateAppointment, updateAppointmentStatus, deleteAppointment,
    generateBill, updateBill,
    addPrescription,
    addLabReport, updateLabReport,
    updateWard,
  };
};
