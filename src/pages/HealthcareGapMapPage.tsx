import React from 'react';
import { useApp } from '../context/AppContext';
import { HealthcareMap } from '../components/map/HealthcareMap';
import { MapPin, Info, ShieldCheck, Compass } from 'lucide-react';

export const HealthcareGapMapPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
            GIS Resource Allocation & Distance Matrix
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Village Healthcare Gap Map
          </h1>
          <p className="text-xs text-slate-500">
            Spatial visualization of rural Karnataka healthcare transit deficits and community responder grid.
          </p>
        </div>

        <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
          <Compass className="w-3.5 h-3.5 text-teal-600" />
          <span>Channapatna Hobli Reference (Lat: 12.5204, Lng: 77.2058)</span>
        </div>
      </div>

      {/* Interactive Map Component */}
      <HealthcareMap heightClass="h-[600px]" />

      {/* Ground Truth Disclaimer (Spec 19) */}
      <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 flex items-start space-x-3 text-xs text-slate-600">
        <Info className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Data Attribution Notice:</strong> Facility locations, ambulance hubs, and transit distances shown reflect verified field research data for the Channapatna - Harohalli - Dayananda Sagar Hospital transit corridor. Distances can be adjusted in the matrix above for local planning simulations.
        </p>
      </div>

    </div>
  );
};
