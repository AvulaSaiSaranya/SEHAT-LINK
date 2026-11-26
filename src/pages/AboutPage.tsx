import React from 'react';
import { useApp } from '../context/AppContext';
import {
  HeartPulse,
  MapPin,
  Clock,
  ShieldCheck,
  Building2,
  Users,
  Compass,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
          Innovation & Research Documentation
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          About SEHAT-LINK
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          "Connected Villages. Faster Care. Safer Lives."
        </p>
      </div>

      {/* Origin Story & Field Research */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-2">
          <h2 className="text-xl font-black text-slate-900">Project Genesis: The Rural Golden Hour Crisis</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            In rural Karnataka, communities located away from national highways face a devastating healthcare challenge: when an acute medical emergency strikes—such as myocardial infarction (heart attack), stroke, respiratory failure, or severe labour complications—there is no full-fledged emergency hospital within the village.
          </p>
        </div>

        {/* Empirical Survey Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <h4 className="font-extrabold text-slate-900 text-sm">Empirical Ground Findings</h4>
            <ul className="space-y-1.5 text-slate-600">
              <li>• <strong>15–16 km</strong> transit required to tertiary care like Dayananda Sagar Hospital.</li>
              <li>• <strong>15–30 minutes</strong> minimum wait time for state 108 ambulances.</li>
              <li>• <strong>Nighttime transport deficit:</strong> Zero public autos after 8:30 PM.</li>
              <li>• Elderly villagers with hypertension and diabetes suffer without early triage.</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 space-y-2">
            <h4 className="font-extrabold text-teal-900 text-sm">The SEHAT-LINK Intervention</h4>
            <ul className="space-y-1.5 text-teal-800">
              <li>• Connects 5 key rural stakeholders into one unified communication bus.</li>
              <li>• Mobilizes local auto-rickshaws and cars as first-responder community ambulances.</li>
              <li>• Pre-arrival alert sent to hospital ED to prepare trauma resuscitation bays.</li>
              <li>• Offline-first PWA resilience + native Kannada speech synthesis.</li>
            </ul>
          </div>
        </div>

        {/* Regulatory Notice & Ethics */}
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs space-y-2">
          <div className="flex items-center space-x-2 font-black text-sm text-amber-950">
            <ShieldCheck className="w-5 h-5 text-amber-600" />
            <span>Ethical, Clinical & Regulatory Notice</span>
          </div>
          <p className="leading-relaxed">
            SEHAT-LINK is a prototype for rural healthcare coordination and emergency dispatch optimization. It does not replace professional medical advice, diagnosis, treatment, or authorized state emergency services (108). All external ambulance integrations in demo mode are simulated to demonstrate interoperability without placing false emergency calls.
          </p>
        </div>

      </div>

      {/* Target Roadmap */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
        <h3 className="text-xl font-black">Future Expansion & Technical Roadmap</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-1">
            <span className="text-teal-400 font-bold uppercase text-[10px]">Phase 2</span>
            <h4 className="font-bold text-white text-sm">LoRaWAN Mesh Radios</h4>
            <p className="text-slate-400">Offline satellite and peer-to-peer radio frequency alerts for zero-connectivity forest hamlets.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-1">
            <span className="text-amber-400 font-bold uppercase text-[10px]">Phase 3</span>
            <h4 className="font-bold text-white text-sm">State 108 CAD Integration</h4>
            <p className="text-slate-400">Authorized Computer-Aided Dispatch (CAD) API integration with state emergency management centres.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-1">
            <span className="text-purple-400 font-bold uppercase text-[10px]">Phase 4</span>
            <h4 className="font-bold text-white text-sm">Tele-ECG Transmission</h4>
            <p className="text-slate-400">Portable Bluetooth single-lead ECG transmitted from village kiosks directly to hospital cardiologists.</p>
          </div>
        </div>

        <div className="pt-2 text-center">
          <button
            onClick={() => navigateTo('villager')}
            className="px-6 py-3 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs"
          >
            Explore Interactive Application &rarr;
          </button>
        </div>
      </div>

    </div>
  );
};
