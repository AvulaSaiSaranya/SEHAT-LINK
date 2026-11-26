import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Truck,
  PhoneCall,
  MapPin,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Navigation,
  Building2,
  Moon,
  Sparkles,
} from 'lucide-react';
import type { EmergencyStatus } from '../types';

export const DriverDashboard: React.FC = () => {
  const {
    vehicles,
    toggleDriverAvailability,
    activeEmergencyCase,
    updateEmergencyStatus,
    navigateTo,
  } = useApp();

  // Ramesh Gowda profile
  const myVehicle = vehicles.find(v => v.driverName.includes('Ramesh')) || vehicles[0];

  const [isNightShift, setIsNightShift] = useState(myVehicle.nightAvailability);

  const handleStatusChange = (newStatus: EmergencyStatus, note?: string) => {
    if (activeEmergencyCase) {
      updateEmergencyStatus(activeEmergencyCase.id, newStatus, 'Ramesh Gowda (Driver)', note);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Profile */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 text-white font-black text-2xl flex items-center justify-center border border-white/30">
            AUTO
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-bold text-amber-200 bg-black/20 px-2.5 py-0.5 rounded-full">
                {myVehicle.registrationNumber}
              </span>
              <span className="text-xs text-amber-100 font-medium">Channapatna Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
              Driver Portal: {myVehicle.driverName}
            </h1>
            <p className="text-xs text-amber-100">
              Community Emergency Volunteer • 4.9 ★ Rating
            </p>
          </div>
        </div>

        {/* Status Toggles */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-black/30 backdrop-blur-sm p-1.5 rounded-2xl border border-white/20 flex items-center space-x-1">
            {(['Available', 'Busy', 'Offline'] as const).map(st => (
              <button
                key={st}
                onClick={() => toggleDriverAvailability(myVehicle.id, st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  myVehicle.availability === st
                    ? 'bg-white text-slate-900 shadow-md font-extrabold'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsNightShift(!isNightShift)}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
              isNightShift
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-black/20 text-white/70 border-white/10'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Night Shift: {isNightShift ? 'Active' : 'Off'}</span>
          </button>
        </div>
      </div>

      {/* Active Emergency Dispatch Alert (Crucial Driver Workflow) */}
      {activeEmergencyCase && activeEmergencyCase.status !== 'Case completed' ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-red-500 shadow-xl space-y-6 animate-in fade-in">
          
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center emergency-pulse">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-red-600 bg-red-50 px-2 py-0.5 rounded">
                  Incoming Emergency Ride Request
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
                  Case #{activeEmergencyCase.id}
                </h2>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full bg-red-600 text-white font-black text-xs">
              {activeEmergencyCase.priority} URGENCY
            </span>
          </div>

          {/* Patient Details & Location Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Patient</span>
              <h4 className="font-extrabold text-slate-900 text-sm">
                {activeEmergencyCase.patientName} (Age {activeEmergencyCase.patientAge})
              </h4>
              <p className="text-slate-600">{activeEmergencyCase.emergencyType}</p>
              <a
                href={`tel:${activeEmergencyCase.patientPhone}`}
                className="inline-flex items-center space-x-1 text-teal-700 font-bold hover:underline pt-1"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Patient ({activeEmergencyCase.patientPhone})</span>
              </a>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Pickup Location</span>
              <h4 className="font-bold text-slate-900">{activeEmergencyCase.location.address}</h4>
              <p className="text-teal-700 font-semibold flex items-center space-x-1 pt-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>GPS: {activeEmergencyCase.location.lat.toFixed(4)}, {activeEmergencyCase.location.lng.toFixed(4)}</span>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">Destination Hospital</span>
              <h4 className="font-bold text-slate-900">{activeEmergencyCase.assignedHospitalName}</h4>
              <p className="text-slate-600">15.6 km via Kanakapura Main Road</p>
              <span className="inline-block mt-1 text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                Pre-Arrival Bed Ready
              </span>
            </div>
          </div>

          {/* Sequential Driver Action Stepper Buttons (Spec 10) */}
          <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-amber-400">
              Driver Transit Action Protocol:
            </h4>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <button
                onClick={() => handleStatusChange('Driver accepting request', 'Driver accepted ride')}
                disabled={activeEmergencyCase.status !== 'Responders notified'}
                className="py-3 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold shadow disabled:opacity-40"
              >
                1. Accept Request
              </button>

              <button
                onClick={() => handleStatusChange('Transport arranged', 'Driver en route to patient')}
                disabled={activeEmergencyCase.status !== 'Driver accepting request'}
                className="py-3 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold shadow disabled:opacity-40"
              >
                2. Mark En Route
              </button>

              <button
                onClick={() => handleStatusChange('Patient picked up', 'Patient secured in auto-rickshaw')}
                disabled={activeEmergencyCase.status !== 'Transport arranged'}
                className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold shadow disabled:opacity-40"
              >
                3. Mark Patient Picked Up
              </button>

              <button
                onClick={() => handleStatusChange('Patient arrived', 'Delivered to Dayananda Sagar Hospital')}
                disabled={activeEmergencyCase.status !== 'Patient picked up'}
                className="py-3 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold shadow disabled:opacity-40"
              >
                4. Mark Hospital Arrived
              </button>
            </div>
          </div>

        </div>
      ) : (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No Active Emergency Requests Right Now</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Your vehicle KA-05-EA-8842 is marked <strong>Available</strong>. You will receive an immediate broadcast alert when an SOS is triggered.
          </p>
        </div>
      )}

      {/* Completed Dispatches History */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-extrabold text-slate-900 text-sm">Recent Emergency Dispatches Log</h3>

        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-bold text-slate-800">CASE-2026-8910 • Narayana Swamy (Age 72)</span>
              <p className="text-slate-500">Suspected cardiac event &rarr; Delivered to Dayananda Sagar Hospital</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
              Completed in 16 min
            </span>
          </div>
        </div>
      </div>

    </div>
  );
};
