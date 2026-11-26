import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  Building2,
  Truck,
  AlertTriangle,
  Layers,
  ZoomIn,
  ZoomOut,
  Navigation,
  Clock,
  Phone,
  ShieldCheck,
  Edit2,
  Check,
} from 'lucide-react';

export const HealthcareMap: React.FC<{
  highlightCaseId?: string;
  heightClass?: string;
}> = ({ highlightCaseId, heightClass = 'h-[500px]' }) => {
  const { facilities, vehicles, emergencyCases, updateFacilityDistance } = useApp();

  const [activeLayer, setActiveLayer] = useState<'all' | 'facilities' | 'drivers' | 'emergencies'>('all');
  const [selectedEntity, setSelectedEntity] = useState<any | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [editingFacilityId, setEditingFacilityId] = useState<string | null>(null);
  const [tempDistance, setTempDistance] = useState<number>(0);

  // Demo coordinates mapped onto relative SVG canvas percentages (0-100%)
  const villageCenter = { x: 50, y: 52, name: 'Channapatna Village Core (Kiosk Point)' };

  // Facility positions
  const mappedFacilities = facilities.map((fac, idx) => {
    // distribute logically: Dayananda Sagar Hospital is far north-east (15.6km)
    if (fac.id === 'fac_01') return { ...fac, x: 84, y: 18, color: '#1e3a8a' }; // Tertiary Hospital
    if (fac.id === 'fac_02') return { ...fac, x: 72, y: 38, color: '#0369a1' }; // Harohalli CHC
    if (fac.id === 'fac_03') return { ...fac, x: 60, y: 44, color: '#0891b2' }; // Kaggalipura PHC
    if (fac.id === 'fac_04') return { ...fac, x: 50, y: 50, color: '#0d9488' }; // Village Sub-Centre
    return { ...fac, x: 47, y: 55, color: '#059669' }; // Pharmacy
  });

  // Drivers positions
  const mappedDrivers = vehicles.map((veh, idx) => {
    const offsets = [
      { x: 52, y: 49 },
      { x: 45, y: 58 },
      { x: 54, y: 56 },
      { x: 62, y: 41 },
      { x: 66, y: 32 },
    ];
    const pos = offsets[idx % offsets.length];
    return { ...veh, x: pos.x, y: pos.y };
  });

  // Active Emergencies
  const mappedEmergencies = emergencyCases
    .filter(c => c.status !== 'Case completed' && c.status !== 'Cancelled')
    .map((em, idx) => ({
      ...em,
      x: 48 + (idx * 4),
      y: 53 + (idx * 2),
    }));

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
      
      {/* Map Control Bar */}
      <div className="p-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        
        {/* Layer Filters */}
        <div className="flex items-center space-x-1">
          <Layers className="w-4 h-4 text-slate-500 mr-1" />
          <button
            onClick={() => setActiveLayer('all')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
              activeLayer === 'all' ? 'bg-teal-600 text-white shadow-sm' : 'bg-white border text-slate-700 hover:bg-slate-100'
            }`}
          >
            All Resources
          </button>
          <button
            onClick={() => setActiveLayer('facilities')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
              activeLayer === 'facilities' ? 'bg-teal-600 text-white shadow-sm' : 'bg-white border text-slate-700 hover:bg-slate-100'
            }`}
          >
            Hospitals & Clinics ({facilities.length})
          </button>
          <button
            onClick={() => setActiveLayer('drivers')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
              activeLayer === 'drivers' ? 'bg-teal-600 text-white shadow-sm' : 'bg-white border text-slate-700 hover:bg-slate-100'
            }`}
          >
            Transport ({vehicles.length})
          </button>
          <button
            onClick={() => setActiveLayer('emergencies')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${
              activeLayer === 'emergencies' ? 'bg-red-600 text-white shadow-sm' : 'bg-white border text-slate-700 hover:bg-slate-100'
            }`}
          >
            Active SOS ({mappedEmergencies.length})
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setZoomLevel(Math.max(0.8, zoomLevel - 0.2))}
            className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-bold text-slate-500">{Math.round(zoomLevel * 100)}%</span>
          <button
            onClick={() => setZoomLevel(Math.min(1.8, zoomLevel + 0.2))}
            className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Main Map Viewport */}
      <div className={`relative ${heightClass} bg-slate-900 overflow-hidden select-none`}>
        
        {/* SVG Roads & Terrain Network */}
        <div
          className="absolute inset-0 transition-transform duration-300 origin-center"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#1e293b" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="#0f172a" />
            <rect width="100" height="100" fill="url(#grid)" />

            {/* Simulated Road Arteries */}
            {/* Primary Highway: Channapatna Village to Dayananda Sagar Hospital */}
            <path
              d="M 50 52 Q 62 48 72 38 T 84 18"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.2"
              strokeDasharray="2,1"
              className="opacity-70 animate-pulse"
            />
            {/* Secondary Rural Road to Kaggalipura */}
            <path d="M 50 52 L 60 44 L 72 38" fill="none" stroke="#475569" strokeWidth="0.8" />
            {/* Village internal loops */}
            <circle cx="50" cy="52" r="6" fill="#14b8a6" fillOpacity="0.08" stroke="#14b8a6" strokeWidth="0.4" />
            <circle cx="50" cy="52" r="14" fill="none" stroke="#0f766e" strokeWidth="0.3" strokeDasharray="1,1" />

            {/* Transit Corridor Distance Indicator */}
            <text x="68" y="27" fill="#38bdf8" fontSize="2.8" fontWeight="bold">
              Transit Corridor: 15.6 km (22m)
            </text>
          </svg>

          {/* Village Center Hub Marker */}
          <div
            style={{ left: `${villageCenter.x}%`, top: `${villageCenter.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
            onClick={() => setSelectedEntity({ type: 'village', ...villageCenter })}
          >
            <div className="w-6 h-6 rounded-full bg-teal-500/20 flex items-center justify-center animate-ping-slow"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-teal-500 border-2 border-white shadow-md"></div>
            </div>
            <div className="absolute top-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded bg-slate-900/90 text-[10px] text-teal-300 font-bold border border-teal-500/30">
              Demo Village Core
            </div>
          </div>

          {/* Render Facilities */}
          {(activeLayer === 'all' || activeLayer === 'facilities') &&
            mappedFacilities.map(fac => (
              <div
                key={fac.id}
                style={{ left: `${fac.x}%`, top: `${fac.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                onClick={() => setSelectedEntity({ type: 'facility', data: fac })}
              >
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center shadow-lg border-2 border-white transition-transform group-hover:scale-125 ${
                    fac.id === 'fac_01' ? 'bg-blue-600 text-white ring-4 ring-blue-500/30' : 'bg-teal-700 text-white'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-md bg-slate-950 text-[10px] font-bold text-white shadow-md border border-slate-700">
                  {fac.name.split(' ')[0]} ({fac.distanceKm} km)
                </div>
              </div>
            ))}

          {/* Render Registered Vehicles */}
          {(activeLayer === 'all' || activeLayer === 'drivers') &&
            mappedDrivers.map(drv => (
              <div
                key={drv.id}
                style={{ left: `${drv.x}%`, top: `${drv.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                onClick={() => setSelectedEntity({ type: 'driver', data: drv })}
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shadow-md border border-white text-white transition-transform group-hover:scale-125 ${
                    drv.vehicleType === 'Ambulance'
                      ? 'bg-red-600 animate-pulse'
                      : drv.availability === 'Available'
                      ? 'bg-emerald-600'
                      : 'bg-amber-600'
                  }`}
                >
                  <Truck className="w-3.5 h-3.5" />
                </div>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded bg-slate-900/90 text-[9px] font-semibold text-slate-200 border border-slate-800">
                  {drv.driverName.split(' ')[0]} ({drv.vehicleType})
                </div>
              </div>
            ))}

          {/* Render Active Emergencies */}
          {(activeLayer === 'all' || activeLayer === 'emergencies') &&
            mappedEmergencies.map(em => (
              <div
                key={em.id}
                style={{ left: `${em.x}%`, top: `${em.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30"
                onClick={() => setSelectedEntity({ type: 'emergency', data: em })}
              >
                <div className="w-8 h-8 rounded-full bg-red-600/40 animate-ping absolute"></div>
                <div className="w-7 h-7 rounded-full bg-red-600 border-2 border-white flex items-center justify-center text-white shadow-lg emergency-pulse">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div className="absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-red-700 text-[10px] font-black text-white shadow-lg">
                  SOS: {em.patientName}
                </div>
              </div>
            ))}
        </div>

        {/* Legend Overlay */}
        <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md p-2.5 rounded-xl border border-slate-700 text-[11px] text-slate-300 space-y-1.5 shadow-lg">
          <div className="font-extrabold text-white text-xs mb-1">Rural Healthcare Gap Grid</div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded bg-blue-600"></span>
            <span>Dayananda Sagar Hospital (15.6 km)</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded bg-teal-600"></span>
            <span>Local PHC / CHC Clinics</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded bg-emerald-600"></span>
            <span>Community Emergency Transport</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded bg-red-600"></span>
            <span>Active SOS Patient Callouts</span>
          </div>
        </div>

        {/* Selected Entity Details Card */}
        {selectedEntity && (
          <div className="absolute top-3 right-3 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-40 text-xs animate-in fade-in">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                {selectedEntity.type} Details
              </span>
              <button
                onClick={() => setSelectedEntity(null)}
                className="text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕
              </button>
            </div>

            {selectedEntity.type === 'facility' && (
              <div className="space-y-2.5 mt-2">
                <h4 className="font-extrabold text-slate-900 text-sm">{selectedEntity.data.name}</h4>
                <p className="text-slate-500">{selectedEntity.data.location}</p>
                
                <div className="grid grid-cols-2 gap-2 py-1">
                  <div className="p-2 rounded-lg bg-slate-50 border">
                    <span className="text-[10px] text-slate-400 block">Distance</span>
                    <span className="font-bold text-slate-800 text-xs">{selectedEntity.data.distanceKm} km</span>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border">
                    <span className="text-[10px] text-slate-400 block">Transit Time</span>
                    <span className="font-bold text-teal-700 text-xs">~{selectedEntity.data.approxTravelTimeMin} mins</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-600">
                  <span>Emergency Beds: <strong>{selectedEntity.data.emergencyBedsAvailable}</strong></span>
                  <span>24x7: <strong>{selectedEntity.data.is24x7 ? 'Yes' : 'No'}</strong></span>
                </div>

                <a
                  href={`tel:${selectedEntity.data.phone}`}
                  className="w-full flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Facility ({selectedEntity.data.phone})</span>
                </a>
              </div>
            )}

            {selectedEntity.type === 'driver' && (
              <div className="space-y-2 mt-2">
                <h4 className="font-extrabold text-slate-900 text-sm">{selectedEntity.data.driverName}</h4>
                <p className="text-slate-500 font-medium">
                  {selectedEntity.data.vehicleType} • {selectedEntity.data.registrationNumber}
                </p>
                <div className="flex items-center space-x-2 text-[11px]">
                  <span className={`px-2 py-0.5 rounded font-bold ${
                    selectedEntity.data.availability === 'Available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {selectedEntity.data.availability}
                  </span>
                  <span>Night Shift: <strong>{selectedEntity.data.nightAvailability ? 'Yes' : 'No'}</strong></span>
                </div>
                <a
                  href={`tel:${selectedEntity.data.phone}`}
                  className="w-full flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-colors mt-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Driver ({selectedEntity.data.phone})</span>
                </a>
              </div>
            )}

            {selectedEntity.type === 'emergency' && (
              <div className="space-y-2 mt-2">
                <div className="flex items-center space-x-1.5 text-red-600 font-black">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{selectedEntity.data.id}</span>
                </div>
                <p className="font-bold text-slate-800">{selectedEntity.data.patientName} (Age {selectedEntity.data.patientAge})</p>
                <p className="text-slate-600">{selectedEntity.data.emergencyType}</p>
                <div className="p-2 rounded-lg bg-red-50 text-red-800 text-[11px] font-semibold border border-red-200">
                  Priority: {selectedEntity.data.priority}
                </div>
              </div>
            )}

          </div>
        )}

      </div>

      {/* Distance & Accessibility Table (Editable) */}
      <div className="p-4 bg-white border-t border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Healthcare Facility Distance & Transit Gap Matrix
            </h4>
            <p className="text-[11px] text-slate-500">
              Verified ground distance from Channapatna village center. Click edit to adjust distance.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px]">
                <th className="pb-2">Facility Name</th>
                <th className="pb-2">Type</th>
                <th className="pb-2">Distance (km)</th>
                <th className="pb-2">Est. Transit Time</th>
                <th className="pb-2">24x7 ICU</th>
                <th className="pb-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {facilities.map(fac => (
                <tr key={fac.id} className="hover:bg-slate-50">
                  <td className="py-2.5 font-bold text-slate-800">{fac.name}</td>
                  <td className="py-2.5 text-slate-500">{fac.type}</td>
                  <td className="py-2.5 font-semibold">
                    {editingFacilityId === fac.id ? (
                      <div className="flex items-center space-x-1">
                        <input
                          type="number"
                          step="0.1"
                          value={tempDistance}
                          onChange={e => setTempDistance(parseFloat(e.target.value) || 0)}
                          className="w-16 p-1 rounded border border-teal-500 text-xs"
                        />
                        <button
                          onClick={() => {
                            updateFacilityDistance(fac.id, tempDistance);
                            setEditingFacilityId(null);
                          }}
                          className="p-1 text-teal-600 hover:text-teal-800"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span>{fac.distanceKm} km</span>
                    )}
                  </td>
                  <td className="py-2.5 text-teal-700 font-semibold">{fac.approxTravelTimeMin} mins</td>
                  <td className="py-2.5">{fac.hasIcu ? '✅ Yes' : '❌ No'}</td>
                  <td className="py-2.5">
                    {editingFacilityId !== fac.id && (
                      <button
                        onClick={() => {
                          setEditingFacilityId(fac.id);
                          setTempDistance(fac.distanceKm);
                        }}
                        className="text-slate-400 hover:text-teal-600 p-1"
                        title="Edit Distance"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
