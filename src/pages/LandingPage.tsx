import React from 'react';
import { useApp } from '../context/AppContext';
import {
  HeartPulse,
  Heart,
  AlertTriangle,
  PlayCircle,
  Truck,
  Building2,
  Stethoscope,
  QrCode,
  ShieldCheck,
  Activity,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  MapPin,
  Clock,
  Sparkles,
  Users,
  Compass,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const {
    navigateTo,
    setIsSosModalOpen,
    startEmergencyDemoWorkflow,
    t,
    switchRole,
  } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-900 via-slate-900 to-slate-950 text-white py-16 sm:py-24 lg:py-32">
        {/* Glow ambient effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold mb-6 animate-in fade-in">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Rural Emergency Healthcare Innovation Pilot</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight max-w-4xl mx-auto leading-tight sm:leading-tight">
            {t.heroTitle}
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t.heroSubtitle}
          </p>

          {/* Action CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigateTo('villager')}
              className="px-6 sm:px-8 py-3.5 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl hover:scale-105 transition-all flex items-center space-x-2"
            >
              <span>{t.getStarted}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => startEmergencyDemoWorkflow()}
              className="px-6 sm:px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-extrabold text-sm sm:text-base shadow-xl hover:scale-105 transition-all flex items-center space-x-2 border border-amber-400/50"
            >
              <PlayCircle className="w-5 h-5 animate-pulse" />
              <span>{t.runEmergencyDemo}</span>
            </button>

            <button
              onClick={() => setIsSosModalOpen(true)}
              className="px-6 sm:px-8 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm sm:text-base shadow-xl emergency-pulse flex items-center space-x-2"
            >
              <AlertTriangle className="w-5 h-5" />
              <span>One-Tap SOS</span>
            </button>
          </div>

          {/* Metric Highlights */}
          <div className="mt-14 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 backdrop-blur-sm">
              <span className="text-2xl sm:text-3xl font-black text-teal-400">15-16 km</span>
              <p className="text-xs text-slate-400 mt-1">Hospital transit distance overcome</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 backdrop-blur-sm">
              <span className="text-2xl sm:text-3xl font-black text-amber-400">11 mins</span>
              <p className="text-xs text-slate-400 mt-1">Average response time target</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 backdrop-blur-sm">
              <span className="text-2xl sm:text-3xl font-black text-emerald-400">24x7</span>
              <p className="text-xs text-slate-400 mt-1">Night emergency driver grid</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 backdrop-blur-sm">
              <span className="text-2xl sm:text-3xl font-black text-blue-400">100%</span>
              <p className="text-xs text-slate-400 mt-1">Offline capable emergency SOS</p>
            </div>
          </div>

        </div>
      </section>

      {/* The Rural Healthcare Problem Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600 bg-red-50 px-3 py-1 rounded-full">
              Field Survey Findings
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-3">
              The Reality of Rural Emergency Care
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Based on empirical ground studies conducted in village hoblis:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold">
                1
              </div>
              <h3 className="font-extrabold text-slate-900 text-base">Distance to Tertiary Care</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Villages lack full-fledged trauma or cardiac units. Advanced medical treatment requires traveling ~15–16 km to tertiary facilities like Dayananda Sagar Hospital.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold">
                2
              </div>
              <h3 className="font-extrabold text-slate-900 text-base">Ambulance Arrival Latency</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Centralized 108 ambulances take between 15 to 30 minutes to reach remote settlements, a critical delay during golden hour emergencies.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                3
              </div>
              <h3 className="font-extrabold text-slate-900 text-base">Nighttime Transit Deficit</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Public transport ceases post 8 PM. Elderly patients with hypertension and diabetes depend solely on neighbours, relatives, or unavailable personal vehicles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solution & Unified Stakeholders */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              The SEHAT-LINK Architecture
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-3">
              A Unified Village Health Grid
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Connecting every stakeholder into one synchronized emergency lifecycle:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* Villager */}
            <div
              onClick={() => {
                switchRole('villager');
                navigateTo('villager');
              }}
              className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-teal-500 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-teal-700 uppercase tracking-wider">Role 1</span>
              <h4 className="font-extrabold text-slate-900 text-sm mt-0.5">Villager / Patient</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                One-tap SOS, voice activation in Kannada, offline draft mode, smart QR health card.
              </p>
            </div>

            {/* ASHA */}
            <div
              onClick={() => {
                switchRole('asha');
                navigateTo('asha');
              }}
              className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-teal-500 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Stethoscope className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Role 2</span>
              <h4 className="font-extrabold text-slate-900 text-sm mt-0.5">ASHA / Nurse</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Village registry, chronic BP & sugar logs, emergency alert listener, scheduled visits.
              </p>
            </div>

            {/* Driver */}
            <div
              onClick={() => {
                switchRole('driver');
                navigateTo('driver');
              }}
              className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-amber-500 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Truck className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Role 3</span>
              <h4 className="font-extrabold text-slate-900 text-sm mt-0.5">Community Driver</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Auto-rickshaws & cars, night shift availability, instant accept/reject, direct telemetry.
              </p>
            </div>

            {/* Hospital */}
            <div
              onClick={() => {
                switchRole('hospital');
                navigateTo('hospital');
              }}
              className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-blue-500 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">Role 4</span>
              <h4 className="font-extrabold text-slate-900 text-sm mt-0.5">Hospital ER Desk</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Pre-arrival notification, trauma bed prep, consented patient history preview, case close.
              </p>
            </div>

            {/* Admin */}
            <div
              onClick={() => {
                switchRole('admin');
                navigateTo('admin');
              }}
              className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-purple-500 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Activity className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">Role 5</span>
              <h4 className="font-extrabold text-slate-900 text-sm mt-0.5">Admin Analytics</h4>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Village gap maps, response time metrics, facility distances, CSV exports, audit trails.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* How it Works: 4 Step Graphic */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
              Rapid Response Protocol
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-3">
              How SEHAT-LINK Saves Critical Minutes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-teal-50/50 border border-teal-100 space-y-3">
              <span className="text-xs font-black text-teal-600 uppercase">Phase 01</span>
              <h4 className="font-extrabold text-slate-900 text-base">One-Tap or Voice SOS</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Villager taps the red SOS or speaks in Kannada ("ನನಗೆ ಸಹಾಯ ಬೇಕು"). GPS coordinates or village landmarks are fetched.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-teal-50/50 border border-teal-100 space-y-3">
              <span className="text-xs font-black text-teal-600 uppercase">Phase 02</span>
              <h4 className="font-extrabold text-slate-900 text-base">AI Clinical Triage</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rules-based urgent triage categorizes emergency (RED / ORANGE / YELLOW) with transparent explanation and immediate actions.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-teal-50/50 border border-teal-100 space-y-3">
              <span className="text-xs font-black text-teal-600 uppercase">Phase 03</span>
              <h4 className="font-extrabold text-slate-900 text-base">Community Driver Dispatch</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Simultaneously alerts local registered auto-rickshaws, cars, and ASHA workers—slashing wait times from 30m to ~6m.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-teal-50/50 border border-teal-100 space-y-3">
              <span className="text-xs font-black text-teal-600 uppercase">Phase 04</span>
              <h4 className="font-extrabold text-slate-900 text-base">Hospital Pre-Arrival Alert</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dayananda Sagar Hospital receives incoming telemetry, reserving emergency beds and trauma specialists before arrival.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Feature Highlights Showcase */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-950 px-3 py-1 rounded-full border border-teal-800">
                Elderly-Centric Healthcare
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                Built specifically for rural citizens who cannot navigate complex apps.
              </h2>
              <ul className="space-y-4 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Full Kannada & English Localization:</strong> Complete interface translated natively for rural accessibility.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Offline PWA Resilience:</strong> Works during network blackouts. Direct dialing to 108 & queued drafts.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Smart QR Health ID:</strong> Instant scanning at clinics reveals BP, blood group, allergies, and emergency contacts.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Village Kiosk Mode:</strong> High-contrast touch screen layout for physical panchayat kiosks.</span>
                </li>
              </ul>

              <div className="pt-2">
                <button
                  onClick={() => navigateTo('kiosk')}
                  className="px-6 py-3 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm transition-all"
                >
                  View Physical Kiosk Experience &rarr;
                </button>
              </div>
            </div>

            <div className="bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-700">
                <span className="text-xs font-bold text-slate-400 uppercase">Emergency Simulation Console</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-red-500/20 text-red-400 border border-red-500/40">
                  Ready to test
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-sm text-white">Full 13-Stage Emergency Demo</h4>
                  <p className="text-xs text-slate-400 mt-0.5">From Jayamma's SOS to Hospital Bay Admission</p>
                </div>
                <button
                  onClick={startEmergencyDemoWorkflow}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center space-x-1.5"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>Run Demo</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <button
                  onClick={() => navigateTo('map')}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-teal-500 text-left"
                >
                  <MapPin className="w-4 h-4 text-teal-400 mb-1" />
                  <span className="font-bold block text-white">Healthcare Gap Map</span>
                  <span className="text-[10px] text-slate-400">15.6 km transit corridor</span>
                </button>

                <button
                  onClick={() => navigateTo('qr-health-id')}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-teal-500 text-left"
                >
                  <QrCode className="w-4 h-4 text-teal-400 mb-1" />
                  <span className="font-bold block text-white">Smart QR ID</span>
                  <span className="text-[10px] text-slate-400">Scan & print card</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-teal-700 to-emerald-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-4xl font-black">
            Ready to explore SEHAT-LINK?
          </h2>
          <p className="text-sm sm:text-base text-teal-100 max-w-xl mx-auto">
            Experience the complete, functional prototype with realistic Channapatna rural pilot data.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => navigateTo('villager')}
              className="px-8 py-3.5 rounded-2xl bg-white text-teal-900 font-extrabold text-sm shadow-xl hover:bg-teal-50 transition-all"
            >
              Enter Patient Dashboard
            </button>
            <button
              onClick={() => navigateTo('login')}
              className="px-8 py-3.5 rounded-2xl bg-teal-900 text-white font-extrabold text-sm shadow-xl hover:bg-teal-950 transition-all border border-teal-500"
            >
              Browse All 5 Stakeholder Portals
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
