import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  AlertTriangle,
  PhoneCall,
  Clock,
  MapPin,
  CheckCircle2,
  Truck,
  Building2,
  ShieldAlert,
  ArrowRight,
  Share2,
  XCircle,
  Sparkles,
} from 'lucide-react';
import type { EmergencyStatus } from '../types';
import { HealthcareMap } from '../components/map/HealthcareMap';

export const EmergencyTrackingPage: React.FC = () => {
  const {
    emergencyCases,
    activeEmergencyCase,
    updateEmergencyStatus,
    cancelEmergencyCase,
    navigateTo,
    currentUser,
  } = useApp();

  // If activeEmergencyCase exists use it, or fallback to first case in record
  const currentCase = activeEmergencyCase || emergencyCases[0];

  const [simulatedCopied, setSimulatedCopied] = useState(false);

  const statusLifecycle: EmergencyStatus[] = [
    'SOS received',
    'Responders notified',
    'Driver accepting request',
    'Transport arranged',
    'Ambulance requested',
    'Patient picked up',
    'Hospital notified',
    'Patient arrived',
    'Case completed',
  ];

  if (!currentCase) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
          <Clock className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">No Active Emergency Case Found</h2>
        <p className="text-xs text-slate-500">Trigger an emergency from the SOS button or run the simulation.</p>
        <button
          onClick={() => navigateTo('villager')}
          className="px-5 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const currentStatusIndex = statusLifecycle.indexOf(currentCase.status);

  const handleShareLocation = () => {
    setSimulatedCopied(true);
    setTimeout(() => setSimulatedCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      
      {/* Top Banner Alert */}
      <div className={`p-5 rounded-3xl border shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
        currentCase.status === 'Case completed'
          ? 'bg-emerald-50 border-emerald-200'
          : 'bg-red-50 border-red-300'
      }`}>
        <div className="flex items-center space-x-3.5">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white flex-shrink-0 ${
            currentCase.status === 'Case completed' ? 'bg-emerald-600' : 'bg-red-600 emergency-pulse'
          }`}>
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-black uppercase tracking-wider text-slate-900">
                {currentCase.id}
              </span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                currentCase.priority === 'RED' ? 'bg-red-600 text-white' : 'bg-amber-500 text-slate-950'
              }`}>
                PRIORITY {currentCase.priority}
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                {currentCase.emergencyType}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">
              Current Status: <span className="text-red-700">{currentCase.status}</span>
            </h2>
          </div>
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto">
          <button
            onClick={handleShareLocation}
            className="flex-1 md:flex-initial flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-sm"
          >
            <Share2 className="w-4 h-4 text-teal-600" />
            <span>{simulatedCopied ? 'Link Copied!' : 'Share Live GPS'}</span>
          </button>

          <a
            href="tel:108"
            className="flex-1 md:flex-initial flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black shadow-md"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call 108</span>
          </a>
        </div>
      </div>

      {/* Main Grid: Stepper + Telemetry / Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 Cols): 9-Step Lifecycle Stepper */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">Emergency Response Lifecycle</h3>
              <p className="text-xs text-slate-500">Real-time synchronized progress milestones</p>
            </div>
            <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
              Step {currentStatusIndex + 1} of 9
            </span>
          </div>

          {/* Stepper Timeline */}
          <div className="relative pl-6 sm:pl-8 space-y-6 border-l-2 border-slate-200">
            {statusLifecycle.map((status, idx) => {
              const isPast = idx < currentStatusIndex;
              const isCurrent = idx === currentStatusIndex;
              return (
                <div key={status} className="relative group">
                  {/* Indicator Dot */}
                  <div
                    className={`absolute -left-[31px] sm:-left-[39px] top-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                      isPast
                        ? 'bg-emerald-600 text-white'
                        : isCurrent
                        ? 'bg-red-600 text-white ring-4 ring-red-100 emergency-pulse'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {isPast ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h4
                        className={`text-xs sm:text-sm font-extrabold ${
                          isCurrent
                            ? 'text-red-700'
                            : isPast
                            ? 'text-slate-800'
                            : 'text-slate-400'
                        }`}
                      >
                        {status}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {status === 'SOS received' && 'Patient GPS location & symptom triage created.'}
                        {status === 'Responders notified' && 'ASHA Lakshmi Bai & nearby drivers broadcasted.'}
                        {status === 'Driver accepting request' && 'Ramesh Gowda accepted emergency ride.'}
                        {status === 'Transport arranged' && 'Auto-rickshaw KA-05-EA-8842 en-route to patient.'}
                        {status === 'Ambulance requested' && 'Simulated Govt 108 ambulance notified.'}
                        {status === 'Patient picked up' && 'Patient safely onboard vehicle.'}
                        {status === 'Hospital notified' && 'Dayananda Sagar Hospital pre-arrival notice sent.'}
                        {status === 'Patient arrived' && 'Admitted into emergency resuscitation bay.'}
                        {status === 'Case completed' && 'Patient stabilized & case successfully closed.'}
                      </p>
                    </div>

                    {/* Simulation transition buttons for judges */}
                    <div className="pt-1 sm:pt-0">
                      {isCurrent && idx < statusLifecycle.length - 1 && (
                        <button
                          onClick={() => updateEmergencyStatus(currentCase.id, statusLifecycle[idx + 1])}
                          className="px-3 py-1 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] shadow-sm flex items-center space-x-1"
                        >
                          <span>Simulate Next &rarr;</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Map Preview */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">
              Live Ambulance / Vehicle Telemetry
            </h4>
            <HealthcareMap heightClass="h-64" highlightCaseId={currentCase.id} />
          </div>

          {/* Cancel Emergency Option */}
          {currentCase.status !== 'Case completed' && currentCase.status !== 'Cancelled' && (
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">Accidental trigger or no longer needed?</span>
              <button
                onClick={() => cancelEmergencyCase(currentCase.id)}
                className="px-3 py-1.5 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 text-xs font-bold"
              >
                Cancel Emergency
              </button>
            </div>
          )}
        </div>

        {/* Right Column (1 Col): Responder Cards & Triage Details */}
        <div className="space-y-6">
          
          {/* Driver Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
              <Truck className="w-5 h-5 text-amber-600" />
              <h3 className="font-extrabold text-slate-900 text-sm">Assigned Community Transport</h3>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-sm">
                AUTO
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm">{currentCase.assignedDriverName || 'Ramesh Gowda'}</h4>
                <p className="text-xs text-slate-500">{currentCase.vehicleType} • {currentCase.vehicleRegNo}</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between text-xs">
              <span className="font-bold text-amber-900">Estimated Arrival:</span>
              <span className="font-black text-amber-950 text-sm">{currentCase.etaMinutes || 4} Mins</span>
            </div>

            <a
              href={`tel:${currentCase.assignedDriverPhone || '+919845067890'}`}
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Driver ({currentCase.assignedDriverPhone || '+91 98450 67890'})</span>
            </a>
          </div>

          {/* Hospital Pre-Arrival Alert Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
              <Building2 className="w-5 h-5 text-blue-600" />
              <h3 className="font-extrabold text-slate-900 text-sm">Destination Hospital Pre-Arrival</h3>
            </div>

            <div className="space-y-1">
              <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm">
                {currentCase.assignedHospitalName || 'Dayananda Sagar Hospital'}
              </h4>
              <p className="text-[11px] text-slate-500">Distance: 15.6 km • Est Transit: ~22 mins</p>
            </div>

            <div className="p-3 rounded-2xl bg-blue-50 border border-blue-200 text-[11px] text-blue-900 font-medium">
              ✅ Pre-arrival notification delivered. Trauma bay and oxygen resuscitation team placed on standby.
            </div>

            <a
              href="tel:08028437000"
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Hospital Emergency Desk (080-28437000)</span>
            </a>
          </div>

          {/* AI Clinical Triage Insight Box */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">AI Prioritization Reason</h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {currentCase.priorityReason}
            </p>
            <p className="text-[10px] text-slate-400 italic">
              "This is an emergency prioritization aid, not a medical diagnosis. When in doubt, contact emergency services immediately."
            </p>
          </div>

          {/* Detailed Audit Event Logs */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Event Audit Log</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto text-[11px]">
              {currentCase.events.map(ev => (
                <div key={ev.id} className="p-2 rounded-lg bg-slate-50 border border-slate-100 space-y-0.5">
                  <div className="flex items-center justify-between font-bold text-slate-800">
                    <span>{ev.status}</span>
                    <span className="text-[10px] text-slate-400">{ev.actor}</span>
                  </div>
                  <p className="text-slate-500">{ev.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
