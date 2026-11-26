import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Stethoscope,
  Users,
  AlertTriangle,
  Heart,
  Calendar,
  Search,
  Filter,
  Plus,
  Activity,
  CheckCircle2,
  Clock,
  Phone,
  FileText,
  X,
  UserCheck,
} from 'lucide-react';
import type { PatientProfile, HealthVisit } from '../types';

export const AshaDashboard: React.FC = () => {
  const {
    patients,
    vitals,
    healthVisits,
    addHealthVisit,
    updateHealthVisitStatus,
    addVitalsRecord,
    emergencyCases,
    navigateTo,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [diseaseFilter, setDiseaseFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  
  // Modals
  const [selectedPatient, setSelectedPatient] = useState<PatientProfile | null>(null);
  const [isVitalsModalOpen, setIsVitalsModalOpen] = useState(false);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
  const [isRegisterPatientOpen, setIsRegisterPatientOpen] = useState(false);

  // Quick vitals record state
  const [systolic, setSystolic] = useState(140);
  const [diastolic, setDiastolic] = useState(90);
  const [bloodSugar, setBloodSugar] = useState(150);
  const [sugarType, setSugarType] = useState<'Fasting' | 'Post-Prandial' | 'Random'>('Post-Prandial');
  const [pulse, setPulse] = useState(78);
  const [notes, setNotes] = useState('');

  // New visit state
  const [visitDate, setVisitDate] = useState(new Date().toISOString().slice(0, 10));
  const [purpose, setPurpose] = useState('Routine Hypertension & Sugar Monitoring');
  const [findings, setFindings] = useState('');

  // Register villager state
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState(55);
  const [newGender, setNewGender] = useState('Female');
  const [newPhone, setNewPhone] = useState('+91 ');
  const [newBloodGroup, setNewBloodGroup] = useState('B+');
  const [newConditions, setNewConditions] = useState('Hypertension');

  // Metrics
  const totalVillagers = patients.length + 18; // base + demo count
  const elderlyCount = patients.filter(p => p.age >= 60).length + 8;
  const bpCount = patients.filter(p => p.chronicConditions.some(c => c.toLowerCase().includes('hypertension'))).length + 12;
  const diabetesCount = patients.filter(p => p.chronicConditions.some(c => c.toLowerCase().includes('diabetes'))).length + 9;
  const activeEmergencies = emergencyCases.filter(c => c.status !== 'Case completed' && c.status !== 'Cancelled').length;

  const filteredPatients = patients.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.village.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDisease =
      diseaseFilter === 'All' ||
      p.chronicConditions.some(c => c.toLowerCase().includes(diseaseFilter.toLowerCase()));

    const matchesRisk =
      riskFilter === 'All' ||
      (riskFilter === 'High' && (p.bpHistoryStatus === 'Stage 2' || p.age >= 70)) ||
      (riskFilter === 'Moderate' && (p.bpHistoryStatus === 'Stage 1' || p.bpHistoryStatus === 'Elevated'));

    return matchesSearch && matchesDisease && matchesRisk;
  });

  const handleSaveVitals = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;

    addVitalsRecord({
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      systolicBp: Number(systolic),
      diastolicBp: Number(diastolic),
      bloodSugar: Number(bloodSugar),
      sugarType,
      pulseRate: Number(pulse),
      measurementDate: new Date().toISOString().slice(0, 10),
      measurementTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      recordedBy: 'Lakshmi Bai (ASHA)',
      notes,
    });

    setIsVitalsModalOpen(false);
    setSelectedPatient(null);
  };

  const handleSaveVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;

    addHealthVisit({
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      ashaWorkerId: 'user_lakshmi_02',
      ashaWorkerName: 'Lakshmi Bai',
      visitDate,
      purpose,
      findings: findings || 'Routine visit completed. Vitals logged.',
      status: 'Completed',
      nextFollowUpDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    });

    setIsVisitModalOpen(false);
    setSelectedPatient(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
            Channapatna Sub-Centre #04
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            ASHA Healthcare Worker Portal
          </h1>
          <p className="text-xs text-slate-500">
            Field Officer: <strong>Lakshmi Bai</strong> • Serving 184 rural households
          </p>
        </div>

        <button
          onClick={() => setIsRegisterPatientOpen(true)}
          className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Villager</span>
        </button>
      </div>

      {/* KPI Stats Cards (Spec 13) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Registered Villagers</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{totalVillagers}</p>
          <span className="text-[10px] text-teal-700 font-semibold">Across 4 hamlets</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Elderly (Age 60+)</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{elderlyCount}</p>
          <span className="text-[10px] text-teal-700 font-semibold">Priority checkups</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">BP Patients</span>
          <p className="text-2xl font-black text-red-600 mt-1">{bpCount}</p>
          <span className="text-[10px] text-red-600 font-semibold">Regular monitoring</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Diabetes Cases</span>
          <p className="text-2xl font-black text-amber-600 mt-1">{diabetesCount}</p>
          <span className="text-[10px] text-amber-600 font-semibold">Glucose tracking</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Today's Visits</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{healthVisits.length}</p>
          <span className="text-[10px] text-teal-700 font-semibold">Home checkups</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-red-300 shadow-sm bg-red-50/40">
          <span className="text-[10px] font-bold text-red-700 uppercase">Active Emergencies</span>
          <p className="text-2xl font-black text-red-600 mt-1">{activeEmergencies}</p>
          <span className="text-[10px] text-red-700 font-semibold">Emergency grid</span>
        </div>
      </div>

      {/* Patient Directory Filter Bar */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search patient name or village..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300"
            />
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto text-xs">
            <select
              value={diseaseFilter}
              onChange={e => setDiseaseFilter(e.target.value)}
              className="p-2 rounded-xl border border-slate-300 bg-white"
            >
              <option value="All">All Conditions</option>
              <option value="Hypertension">Hypertension</option>
              <option value="Diabetes">Diabetes</option>
              <option value="Pregnancy">Pregnancy</option>
              <option value="Heart">Heart</option>
            </select>

            <select
              value={riskFilter}
              onChange={e => setRiskFilter(e.target.value)}
              className="p-2 rounded-xl border border-slate-300 bg-white"
            >
              <option value="All">All Risk Levels</option>
              <option value="High">High Risk Only</option>
              <option value="Moderate">Moderate Risk</option>
            </select>
          </div>
        </div>

        {/* Patients Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px]">
                <th className="pb-2">Patient Name</th>
                <th className="pb-2">Age / Blood</th>
                <th className="pb-2">Chronic Conditions</th>
                <th className="pb-2">Last BP / Sugar Status</th>
                <th className="pb-2">Emergency Contact</th>
                <th className="pb-2 text-right">ASHA Clinical Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map(p => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="py-3 font-bold text-slate-900">
                    {p.name}
                    <span className="text-[10px] text-slate-500 block font-normal">{p.village}</span>
                  </td>
                  <td className="py-3 text-slate-700">
                    {p.age} yrs • <strong className="text-red-700">{p.bloodGroup}</strong>
                  </td>
                  <td className="py-3">
                    <div className="flex flex-wrap gap-1">
                      {p.chronicConditions.map(c => (
                        <span key={c} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      p.bpHistoryStatus === 'Stage 2' ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      BP: {p.bpHistoryStatus}
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Sugar: {p.sugarHistoryStatus}</span>
                  </td>
                  <td className="py-3 text-slate-600">
                    {p.emergencyContact.name} ({p.emergencyContact.phone})
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center space-x-1">
                      <button
                        onClick={() => {
                          setSelectedPatient(p);
                          setIsVitalsModalOpen(true);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px]"
                      >
                        Record Vitals
                      </button>
                      <button
                        onClick={() => {
                          setSelectedPatient(p);
                          setIsVisitModalOpen(true);
                        }}
                        className="px-2.5 py-1 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-[11px]"
                      >
                        Log Visit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Vitals Modal */}
      {isVitalsModalOpen && selectedPatient && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-sm">
                Record Vitals: {selectedPatient.name}
              </h3>
              <button onClick={() => setIsVitalsModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveVitals} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Systolic BP</label>
                  <input
                    type="number"
                    value={systolic}
                    onChange={e => setSystolic(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Diastolic BP</label>
                  <input
                    type="number"
                    value={diastolic}
                    onChange={e => setDiastolic(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Blood Sugar (mg/dL)</label>
                  <input
                    type="number"
                    value={bloodSugar}
                    onChange={e => setBloodSugar(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Test Type</label>
                  <select
                    value={sugarType}
                    onChange={e => setSugarType(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="Fasting">Fasting</option>
                    <option value="Post-Prandial">Post-Prandial</option>
                    <option value="Random">Random</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Pulse (bpm)</label>
                <input
                  type="number"
                  value={pulse}
                  onChange={e => setPulse(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Field Observation Note</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="e.g. Verified medicine stock, patient resting quietly..."
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsVitalsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 shadow"
                >
                  Save Vitals Reading
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Log Visit Modal */}
      {isVisitModalOpen && selectedPatient && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-sm">
                Log Health Visit: {selectedPatient.name}
              </h3>
              <button onClick={() => setIsVisitModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveVisit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Visit Date</label>
                <input
                  type="date"
                  value={visitDate}
                  onChange={e => setVisitDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Purpose</label>
                <input
                  type="text"
                  value={purpose}
                  onChange={e => setPurpose(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Clinical Findings & Advice</label>
                <textarea
                  rows={3}
                  value={findings}
                  onChange={e => setFindings(e.target.value)}
                  placeholder="Record patient complaints, diet advice, medicine verification..."
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsVisitModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 shadow"
                >
                  Submit Visit Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Register New Villager Modal */}
      {isRegisterPatientOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-sm">Register New Villager</h3>
              <button onClick={() => setIsRegisterPatientOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={e => {
                e.preventDefault();
                alert(`Villager ${newName} registered with generated ABHA ID.`);
                setIsRegisterPatientOpen(false);
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  placeholder="e.g. Parvathamma"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Age</label>
                  <input
                    type="number"
                    value={newAge}
                    onChange={e => setNewAge(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Blood Group</label>
                  <select
                    value={newBloodGroup}
                    onChange={e => setNewBloodGroup(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="A+">A+</option>
                    <option value="B+">B+</option>
                    <option value="O+">O+</option>
                    <option value="AB+">AB+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={newPhone}
                  onChange={e => setNewPhone(e.target.value)}
                  placeholder="+91 98450 00000"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Known Chronic Conditions</label>
                <input
                  type="text"
                  value={newConditions}
                  onChange={e => setNewConditions(e.target.value)}
                  placeholder="e.g. Hypertension, Diabetes, Asthma"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsRegisterPatientOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 shadow"
                >
                  Complete Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
