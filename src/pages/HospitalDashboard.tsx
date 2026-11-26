import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Building2,
  AlertTriangle,
  Clock,
  MapPin,
  CheckCircle2,
  Truck,
  Activity,
  Bed,
  FileText,
  PhoneCall,
  UserCheck,
  Sparkles,
} from 'lucide-react';

export const HospitalDashboard: React.FC = () => {
  const {
    emergencyCases,
    updateEmergencyStatus,
    activeEmergencyCase,
    facilities,
    currentUser,
  } = useApp();

  const [triageNote, setTriageNote] = useState('');
  const [traumaBayReady, setTraumaBayReady] = useState(false);

  const incomingCases = emergencyCases.filter(
    c => c.status !== 'Case completed' && c.status !== 'Cancelled'
  );

  const completedCases = emergencyCases.filter(c => c.status === 'Case completed');

  const handleAcknowledge = (caseId: string) => {
    updateEmergencyStatus(
      caseId,
      'Hospital notified',
      'Dayananda Sagar ER Desk',
      'Pre-arrival acknowledged. Emergency department alerted.'
    );
  };

  const handleBayReady = (caseId: string) => {
    setTraumaBayReady(true);
    updateEmergencyStatus(
      caseId,
      'Transport arranged',
      'Dayananda Sagar ER Desk',
      'Resuscitation Bay #02 prepared with high-flow oxygen and crash cart.'
    );
  };

  const handlePatientArrived = (caseId: string) => {
    updateEmergencyStatus(
      caseId,
      'Patient arrived',
      'Dayananda Sagar ER Desk',
      'Patient safely received at emergency triage bay.'
    );
  };

  const handleCloseCase = (caseId: string) => {
    updateEmergencyStatus(
      caseId,
      'Case completed',
      'Dr. S. K. Murthy (ER In-charge)',
      'Patient stabilized. Transferred to Intensive Coronary Care Unit (ICCU).'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white font-black text-2xl flex items-center justify-center border border-blue-400">
            <Building2 className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-bold text-blue-300 bg-blue-950 px-2.5 py-0.5 rounded-full border border-blue-800">
                Tertiary Care Trauma Centre
              </span>
              <span className="text-xs text-slate-400">15.6 km from Channapatna</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
              Dayananda Sagar Hospital Pre-Arrival Portal
            </h1>
            <p className="text-xs text-slate-300">
              Department of Emergency Medicine & Critical Care
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-blue-950/80 border border-blue-800 text-xs text-right">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Available ER Beds</span>
            <span className="text-xl font-black text-emerald-400">8 / 10 Beds Free</span>
          </div>
        </div>
      </div>

      {/* Incoming Simulated Emergency Cases (Spec 16) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900 flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-red-600 animate-pulse" />
            <span>Simulated Incoming Pre-Arrival Emergency Alerts ({incomingCases.length})</span>
          </h2>
          <span className="text-xs text-slate-500 font-semibold">Real-time Telemetry Grid</span>
        </div>

        {incomingCases.length > 0 ? (
          incomingCases.map(c => (
            <div
              key={c.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-red-500 shadow-xl space-y-6 animate-in fade-in"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-xs font-black px-2.5 py-1 rounded bg-slate-900 text-white">
                    {c.id}
                  </span>
                  <span className={`px-2.5 py-1 rounded text-xs font-black ${
                    c.priority === 'RED' ? 'bg-red-600 text-white' : 'bg-amber-500 text-slate-950'
                  }`}>
                    {c.priority} PRIORITY
                  </span>
                  <span className="text-xs font-bold text-slate-700">{c.emergencyType}</span>
                </div>

                <div className="text-right">
                  <span className="text-xs font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                    Live Status: {c.status}
                  </span>
                </div>
              </div>

              {/* Triage Telemetry Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                
                {/* Patient Summary */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Patient Bio</span>
                  <h4 className="font-extrabold text-slate-900 text-sm">
                    {c.patientName} (Age {c.patientAge})
                  </h4>
                  <p className="text-slate-600">Blood Group: O+ • Geriatric</p>
                  <p className="text-red-700 font-bold text-[11px]">Allergies: Penicillin, Sulfa</p>
                </div>

                {/* Clinical Urgency Factors */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Field Assessment</span>
                  <p className="text-slate-700">
                    Conscious: <strong>{c.isConscious ? 'Yes' : 'No'}</strong>
                  </p>
                  <p className="text-slate-700">
                    Normal Breathing: <strong>{c.isBreathingNormally ? 'Yes' : 'No (Distress)'}</strong>
                  </p>
                  <p className="text-slate-600 text-[11px] truncate">{c.notes || 'No landmark notes.'}</p>
                </div>

                {/* Transit Mode & ETA */}
                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-1">
                  <span className="text-[10px] font-bold text-amber-800 uppercase">Transit & Driver</span>
                  <h4 className="font-bold text-slate-900">{c.assignedDriverName} ({c.vehicleType})</h4>
                  <p className="text-slate-700 font-mono">{c.vehicleRegNo}</p>
                  <div className="flex items-center space-x-1 text-amber-900 font-black pt-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Est Arrival: ~{c.etaMinutes || 6} Mins</span>
                  </div>
                </div>

                {/* Emergency Location */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Origin Coordinates</span>
                  <p className="font-bold text-slate-900">{c.village}</p>
                  <p className="text-slate-600 text-[11px]">{c.location.address}</p>
                  <a
                    href={`tel:${c.patientPhone}`}
                    className="inline-flex items-center space-x-1 text-teal-700 font-bold hover:underline pt-1"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Patient Caregiver</span>
                  </a>
                </div>

              </div>

              {/* Consented Medical Snapshot */}
              <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-2 text-xs">
                <div className="flex items-center space-x-2 text-blue-900 font-extrabold">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span>Consented Emergency Clinical Snapshot (ABHA 91-4821-9012)</span>
                </div>
                <p className="text-slate-700 leading-relaxed">
                  Patient has known Stage 2 Hypertension & Type 2 Diabetes. Daily prescriptions include Amlodipine 5mg and Metformin 500mg. Recent BP recorded at 154/96 mmHg.
                </p>
              </div>

              {/* Hospital Action Console (Spec 16) */}
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    onClick={() => handleAcknowledge(c.id)}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm"
                  >
                    1. Acknowledge Incoming Patient
                  </button>

                  <button
                    onClick={() => handleBayReady(c.id)}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm"
                  >
                    2. Mark Resuscitation Bay Ready
                  </button>

                  <button
                    onClick={() => handlePatientArrived(c.id)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-sm"
                  >
                    3. Mark Patient Arrived at Bay
                  </button>

                  <button
                    onClick={() => handleCloseCase(c.id)}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold shadow-sm"
                  >
                    4. Discharge / Close Case
                  </button>
                </div>

                <a
                  href={`tel:${c.assignedDriverPhone || '9845067890'}`}
                  className="px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Transit Driver</span>
                </a>
              </div>

            </div>
          ))
        ) : (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-600" />
            <h3 className="text-base font-bold text-slate-800">No Active Inbound Emergencies</h3>
            <p className="text-xs text-slate-500">Trauma bays are clear and on standby.</p>
          </div>
        )}
      </div>

      {/* Historical Completed Hospital Cases */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-extrabold text-slate-900 text-sm">Resolved Case Audit Registry</h3>

        <div className="space-y-3 text-xs">
          {completedCases.map(cc => (
            <div key={cc.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900">{cc.id} • {cc.patientName} (Age {cc.patientAge})</span>
                <p className="text-slate-500">{cc.emergencyType} • Priority: {cc.priority}</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                Closed Successfully
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
