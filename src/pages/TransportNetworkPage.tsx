import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Truck,
  Car,
  PhoneCall,
  Moon,
  Filter,
  Plus,
  ShieldCheck,
  CheckCircle,
  X,
  AlertTriangle,
  Star,
  Users,
} from 'lucide-react';
import type { Vehicle } from '../types';

export const TransportNetworkPage: React.FC = () => {
  const { vehicles, registerVehicle, currentUser, navigateTo } = useApp();

  const [nightFilterOnly, setNightFilterOnly] = useState(false);
  const [vehicleTypeFilter, setVehicleTypeFilter] = useState('All');
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  // New driver state
  const [driverName, setDriverName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleType, setVehicleType] = useState<any>('Auto-Rickshaw');
  const [regNo, setRegNo] = useState('');
  const [capacity, setCapacity] = useState(3);
  const [nightAvailability, setNightAvailability] = useState(true);

  const filteredVehicles = vehicles.filter(v => {
    if (nightFilterOnly && !v.nightAvailability) return false;
    if (vehicleTypeFilter !== 'All' && v.vehicleType !== vehicleTypeFilter) return false;
    return true;
  });

  const handleRegisterDriver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!driverName || !phone || !regNo) return;

    registerVehicle({
      driverId: `drv_${Date.now()}`,
      driverName,
      phone,
      vehicleType,
      registrationNumber: regNo.toUpperCase(),
      capacity: Number(capacity),
      availability: 'Available',
      nightAvailability,
      isEmergencyVolunteer: true,
      currentVillage: 'Channapatna Hobli',
      distanceKm: 0.8,
      etaMinutes: 5,
      rating: 5.0,
    });

    setIsRegisterModalOpen(false);
    setDriverName('');
    setPhone('');
    setRegNo('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
            Community First-Responder Grid
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Emergency Transport Network
          </h1>
          <p className="text-xs text-slate-500">
            Local auto-rickshaws, cars, and community volunteers filling the 15–30 min ambulance gap.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigateTo('driver')}
            className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs"
          >
            Driver Portal &rarr;
          </button>
          <button
            onClick={() => setIsRegisterModalOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Register As Driver</span>
          </button>
        </div>
      </div>

      {/* Filter Bar with Night Emergency Switch */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4 text-xs">
        
        {/* Vehicle Type Tabs */}
        <div className="flex items-center space-x-1 overflow-x-auto pb-1 sm:pb-0">
          {['All', 'Auto-Rickshaw', 'Car', 'Motorcycle', 'Community Van', 'Ambulance'].map(t => (
            <button
              key={t}
              onClick={() => setVehicleTypeFilter(t)}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-colors ${
                vehicleTypeFilter === t
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Night Emergency Filter Toggle (Spec 10) */}
        <label className="flex items-center space-x-2 cursor-pointer p-2 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-sm">
          <Moon className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>Night Emergency Drivers Only</span>
          <input
            type="checkbox"
            checked={nightFilterOnly}
            onChange={e => setNightFilterOnly(e.target.checked)}
            className="w-4 h-4 text-amber-500 rounded focus:ring-amber-400 ml-2"
          />
        </label>

      </div>

      {/* Grid of Registered Vehicles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVehicles.map(veh => (
          <div
            key={veh.id}
            className={`bg-white rounded-3xl p-6 border transition-all shadow-sm flex flex-col justify-between ${
              veh.availability === 'Available'
                ? 'border-slate-200 hover:border-teal-500'
                : 'border-slate-200 opacity-80'
            }`}
          >
            <div className="space-y-4">
              
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm ${
                    veh.vehicleType === 'Ambulance'
                      ? 'bg-red-100 text-red-700'
                      : veh.vehicleType === 'Auto-Rickshaw'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-teal-100 text-teal-800'
                  }`}>
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm leading-snug">
                      {veh.driverName}
                    </h3>
                    <p className="text-xs text-slate-500 font-semibold">{veh.vehicleType}</p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                    veh.availability === 'Available'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : veh.availability === 'Busy'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {veh.availability}
                </span>
              </div>

              {/* Specs & Night Shift Badge */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Reg Number:</span>
                  <span className="font-mono font-bold text-slate-900">{veh.registrationNumber}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Seating Capacity:</span>
                  <span className="font-bold text-slate-900">{veh.capacity} Passengers</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Location:</span>
                  <span className="font-bold text-teal-700">{veh.currentVillage} (~{veh.distanceKm} km)</span>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-slate-200">
                  <span className="flex items-center space-x-1 font-bold text-slate-700">
                    <Moon className="w-3.5 h-3.5 text-amber-500" />
                    <span>Night Shift:</span>
                  </span>
                  <span className={`font-black ${veh.nightAvailability ? 'text-emerald-700' : 'text-slate-400'}`}>
                    {veh.nightAvailability ? '✅ Available 24x7' : '❌ Day Only'}
                  </span>
                </div>
              </div>

              {/* Volunteer & Rating */}
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="font-bold text-slate-800">{veh.rating}</span>
                </span>
                {veh.isEmergencyVolunteer && (
                  <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    Community Volunteer
                  </span>
                )}
              </div>

            </div>

            {/* Direct Calling & Request Action */}
            <div className="pt-4 mt-2 border-t border-slate-100 flex items-center space-x-2">
              <a
                href={`tel:${veh.phone}`}
                className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-slate-900 hover:bg-teal-700 text-white font-bold text-xs transition-colors shadow-sm"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Driver ({veh.phone})</span>
              </a>
            </div>

          </div>
        ))}
      </div>

      {/* Driver Registration Modal */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-sm">Register as Community Driver</h3>
              <button onClick={() => setIsRegisterModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterDriver} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Driver Full Name</label>
                <input
                  type="text"
                  required
                  value={driverName}
                  onChange={e => setDriverName(e.target.value)}
                  placeholder="e.g. Ramesh Gowda"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Mobile Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+91 98450 67890"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Vehicle Type</label>
                  <select
                    value={vehicleType}
                    onChange={e => setVehicleType(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="Auto-Rickshaw">Auto-Rickshaw</option>
                    <option value="Car">Car</option>
                    <option value="Motorcycle">Motorcycle</option>
                    <option value="Community Van">Community Van</option>
                    <option value="Ambulance">Ambulance</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Vehicle Reg No.</label>
                  <input
                    type="text"
                    required
                    value={regNo}
                    onChange={e => setRegNo(e.target.value)}
                    placeholder="KA-05-EA-8842"
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Passenger Capacity</label>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={capacity}
                  onChange={e => setCapacity(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="flex items-center space-x-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <input
                  type="checkbox"
                  id="nightAvail"
                  checked={nightAvailability}
                  onChange={e => setNightAvailability(e.target.checked)}
                  className="w-4 h-4 text-teal-600 rounded"
                />
                <label htmlFor="nightAvail" className="font-bold text-slate-800 text-xs cursor-pointer">
                  Available for Nighttime Emergencies (Post 9 PM)
                </label>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsRegisterModalOpen(false)}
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
