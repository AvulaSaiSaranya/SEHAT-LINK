import React from 'react';
import { useApp } from '../context/AppContext';
import {
  AlertTriangle,
  Mic,
  PhoneCall,
  QrCode,
  Activity,
  Heart,
  Truck,
  Building2,
  Calendar,
  Clock,
  ArrowRight,
  User,
  ShieldAlert,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

export const VillagerDashboard: React.FC = () => {
  const {
    currentUser,
    patients,
    vitals,
    vehicles,
    facilities,
    emergencyCases,
    healthVisits,
    navigateTo,
    setIsSosModalOpen,
    setIsVoiceSosOpen,
    t,
  } = useApp();

  // Find Jayamma's patient profile
  const patient = patients.find(p => p.name.includes('Jayamma')) || patients[0];

  // Latest vitals
  const patientVitals = vitals.filter(v => v.patientName.includes('Jayamma'));
  const latestVital = patientVitals[0];

  // Available vehicles
  const availableVehicles = vehicles.filter(v => v.availability === 'Available');

  // Emergency cases for this villager
  const myEmergencies = emergencyCases.filter(c => c.patientName.includes('Jayamma'));

  // Upcoming visits
  const myVisits = healthVisits.filter(v => v.patientName.includes('Jayamma'));

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none -mr-10 -mb-10">
          <Heart className="w-72 h-72" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-teal-400/50 shadow-md flex-shrink-0">
              <img
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'}
                alt={patient.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-[11px] font-bold text-teal-300 uppercase tracking-wider bg-teal-950/60 px-2.5 py-0.5 rounded-full border border-teal-800">
                  {patient.village}
                </span>
                <span className="text-[11px] text-slate-300">Age: {patient.age} yrs • Blood Group: {patient.bloodGroup}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Namaskara, {patient.name}!
              </h1>
              <p className="text-xs sm:text-sm text-teal-200">
                ASHA Guide: <strong>{patient.assignedAshaWorker}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={() => navigateTo('qr-health-id')}
              className="flex-1 md:flex-initial flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all backdrop-blur-sm"
            >
              <QrCode className="w-4 h-4 text-teal-300" />
              <span>Smart Health ID</span>
            </button>
            <button
              onClick={() => navigateTo('vitals')}
              className="flex-1 md:flex-initial flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs shadow-md transition-all"
            >
              <Activity className="w-4 h-4" />
              <span>Log BP / Sugar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Prominent High-Contrast RED Emergency SOS Button (Spec 5 & 6) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-red-50 border-2 border-red-500 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-black uppercase tracking-wider">
            <AlertTriangle className="w-3.5 h-3.5 animate-bounce" />
            <span>URGENT EMERGENCY TRIGGER</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Need Immediate Emergency Help?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
            Instantly alerts nearest ASHA nurse Lakshmi, 3 community drivers, and transmits pre-arrival notice to Dayananda Sagar Hospital.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto flex-shrink-0">
          <button
            onClick={() => setIsSosModalOpen(true)}
            className="w-full sm:w-auto px-8 py-5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-lg sm:text-xl shadow-2xl emergency-pulse flex items-center justify-center space-x-3 transition-transform active:scale-95"
          >
            <AlertTriangle className="w-7 h-7 animate-bounce" />
            <span>ONE-TAP SOS</span>
          </button>

          <button
            onClick={() => setIsVoiceSosOpen(true)}
            className="w-full sm:w-auto px-5 py-5 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm border-2 border-slate-300 flex items-center justify-center space-x-2 shadow-sm"
            title="Voice SOS (English & Kannada)"
          >
            <Mic className="w-5 h-5 text-teal-600" />
            <span>Voice SOS</span>
          </button>
        </div>
      </div>

      {/* Quick Action Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        {/* Call 108 */}
        <a
          href="tel:108"
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-red-400 shadow-sm hover:shadow transition-all group flex flex-col justify-between"
        >
          <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm">Call 108 Ambulance</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">Govt Emergency Dispatch</p>
          </div>
        </a>

        {/* Call Family Contact */}
        <a
          href={`tel:${patient.emergencyContact.phone}`}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-teal-400 shadow-sm hover:shadow transition-all group flex flex-col justify-between"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm">Call {patient.emergencyContact.name.split(' ')[0]}</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">{patient.emergencyContact.relationship}</p>
          </div>
        </a>

        {/* Community Drivers */}
        <button
          onClick={() => navigateTo('transport')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow transition-all text-left group flex flex-col justify-between"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm">{availableVehicles.length} Vehicles Nearby</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">Auto & Cars Available</p>
          </div>
        </button>

        {/* Live Tracking */}
        <button
          onClick={() => navigateTo('tracking')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow transition-all text-left group flex flex-col justify-between"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm">Live Emergency Status</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">Track Active Case Lifecycle</p>
          </div>
        </button>

      </div>

      {/* Middle Section: Vitals Status + Nearest Facilities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* BP & Sugar Vitals Summary Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-teal-600" />
              <h3 className="font-extrabold text-slate-900 text-sm">Chronic Vitals Status</h3>
            </div>
            <button
              onClick={() => navigateTo('vitals')}
              className="text-xs text-teal-600 hover:underline font-bold"
            >
              Full History &rarr;
            </button>
          </div>

          {latestVital ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className={`p-4 rounded-2xl border ${
                  latestVital.systolicBp > 140 ? 'bg-red-50 border-red-200' : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className="text-[10px] uppercase font-bold text-slate-500">Blood Pressure</span>
                  <div className="flex items-baseline space-x-1 mt-1">
                    <span className="text-2xl font-black text-slate-900">
                      {latestVital.systolicBp}/{latestVital.diastolicBp}
                    </span>
                    <span className="text-[10px] text-slate-500">mmHg</span>
                  </div>
                  <span className={`inline-block mt-1 text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    latestVital.systolicBp > 140 ? 'bg-red-200 text-red-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {latestVital.systolicBp > 140 ? 'Stage 2 Elevated' : 'Normal'}
                  </span>
                </div>

                <div className={`p-4 rounded-2xl border ${
                  latestVital.bloodSugar > 180 ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'
                }`}>
                  <span className="text-[10px] uppercase font-bold text-slate-500">Blood Sugar</span>
                  <div className="flex items-baseline space-x-1 mt-1">
                    <span className="text-2xl font-black text-slate-900">
                      {latestVital.bloodSugar}
                    </span>
                    <span className="text-[10px] text-slate-500">mg/dL</span>
                  </div>
                  <span className="inline-block mt-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                    {latestVital.sugarType}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 flex items-center justify-between">
                <span>Last checked: {latestVital.measurementDate}</span>
                <span>By: {latestVital.recordedBy}</span>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500">No vitals logged yet.</p>
          )}

          {/* Clinician threshold notice */}
          <p className="text-[10px] text-slate-400 italic pt-2 border-t border-slate-100">
            Measurements outside your configured range may require assessment by a qualified healthcare professional.
          </p>
        </div>

        {/* Nearest Healthcare Facilities with Ground Distances */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-teal-600" />
              <h3 className="font-extrabold text-slate-900 text-sm">Nearest Healthcare Facilities</h3>
            </div>
            <button
              onClick={() => navigateTo('map')}
              className="text-xs text-teal-600 hover:underline font-bold"
            >
              View Gap Map &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {facilities.slice(0, 4).map(fac => (
              <div
                key={fac.id}
                className="p-3.5 rounded-2xl border border-slate-100 hover:border-slate-300 bg-slate-50/50 flex items-start justify-between space-x-3 transition-colors"
              >
                <div className="space-y-1">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    fac.id === 'fac_01' ? 'bg-blue-100 text-blue-800' : 'bg-teal-100 text-teal-800'
                  }`}>
                    {fac.type}
                  </span>
                  <h4 className="font-extrabold text-slate-900 text-xs leading-snug">{fac.name}</h4>
                  <p className="text-[11px] text-slate-500">{fac.location}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="font-black text-slate-900 text-xs block">{fac.distanceKm} km</span>
                  <span className="text-[10px] text-teal-700 font-semibold">~{fac.approxTravelTimeMin}m</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Section: Previous Emergency Requests & Upcoming Visits */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Previous Emergency Requests */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-extrabold text-slate-900 text-sm">Emergency Requests History</h3>
            <button
              onClick={() => navigateTo('tracking')}
              className="text-xs text-teal-600 hover:underline font-bold"
            >
              Live Stepper &rarr;
            </button>
          </div>

          <div className="space-y-3">
            {myEmergencies.map(em => (
              <div
                key={em.id}
                onClick={() => navigateTo('tracking', { caseId: em.id })}
                className="p-3.5 rounded-2xl border border-slate-200 hover:border-teal-500 cursor-pointer transition-all flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-slate-900">{em.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                      em.status === 'Case completed' ? 'bg-slate-100 text-slate-700' : 'bg-red-100 text-red-700 animate-pulse'
                    }`}>
                      {em.status}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-600">{em.emergencyType}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Health Visits */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-extrabold text-slate-900 text-sm">Upcoming Health Checkups</h3>
            <span className="text-xs text-slate-500 font-medium">ASHA Schedule</span>
          </div>

          <div className="space-y-3">
            {myVisits.map(visit => (
              <div key={visit.id} className="p-3.5 rounded-2xl bg-teal-50/40 border border-teal-100 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-teal-900">{visit.purpose}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-800">
                    {visit.visitDate}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{visit.findings}</p>
                <div className="text-[10px] text-teal-700 font-semibold pt-1">
                  Worker: {visit.ashaWorkerName}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
