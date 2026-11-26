import React from 'react';
import { useApp } from '../../context/AppContext';
import { HeartPulse, PhoneCall, ShieldAlert, Heart, Building, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, setLanguage, language } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-20 lg:pb-12 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Disclaimer Alert Box */}
        <div className="mb-10 p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-white text-sm">Regulatory & Clinical Prototype Notice</h4>
              <p className="text-slate-300 text-xs mt-0.5 leading-relaxed">
                SEHAT-LINK is a prototype for rural healthcare coordination. It does not replace professional medical advice, emergency services, hospitals, or ambulances. Emergency integrations shown in demo mode are simulated. In a live life-threatening emergency, dial 108 or contact local medical authorities immediately.
              </p>
            </div>
          </div>
          <a
            href="tel:108"
            className="flex-shrink-0 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold flex items-center space-x-2 shadow-md transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Dial 108 (Govt EMS)</span>
          </a>
        </div>

        {/* 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand & Field Survey Note */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-teal-500 text-slate-900 font-extrabold flex items-center justify-center">
                <HeartPulse className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-black text-white">SEHAT-LINK</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Born from field research in rural Karnataka. Bridging the critical 15–30 minute emergency transit gap between remote villages and tertiary healthcare centers.
            </p>
            <p className="text-teal-400 font-semibold text-[11px]">
              "Connected Villages. Faster Care. Safer Lives."
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Core Modules</h5>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => navigateTo('villager')} className="hover:text-teal-400 transition-colors">Villager Dashboard</button></li>
              <li><button onClick={() => navigateTo('tracking')} className="hover:text-teal-400 transition-colors">Live Emergency SOS</button></li>
              <li><button onClick={() => navigateTo('transport')} className="hover:text-teal-400 transition-colors">Community Vehicle Grid</button></li>
              <li><button onClick={() => navigateTo('qr-health-id')} className="hover:text-teal-400 transition-colors">Digital Health QR ID</button></li>
              <li><button onClick={() => navigateTo('vitals')} className="hover:text-teal-400 transition-colors">BP & Diabetes Care</button></li>
            </ul>
          </div>

          {/* Stakeholder Portals */}
          <div>
            <h5 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Stakeholders</h5>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => navigateTo('asha')} className="hover:text-teal-400 transition-colors">ASHA / Nurse Portal</button></li>
              <li><button onClick={() => navigateTo('driver')} className="hover:text-teal-400 transition-colors">Driver Transport Network</button></li>
              <li><button onClick={() => navigateTo('hospital')} className="hover:text-teal-400 transition-colors">Dayananda Sagar ER Desk</button></li>
              <li><button onClick={() => navigateTo('admin')} className="hover:text-teal-400 transition-colors">District Admin Analytics</button></li>
              <li><button onClick={() => navigateTo('kiosk')} className="hover:text-teal-400 transition-colors">Village Physical Kiosk Mode</button></li>
            </ul>
          </div>

          {/* Innovation & Field Specs */}
          <div>
            <h5 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Research Pilot</h5>
            <p className="text-slate-400 leading-relaxed text-xs mb-3">
              Field Tested at: <span className="text-white font-semibold">Channapatna Hobli</span><br />
              Reference Hospital: <span className="text-white font-semibold">Dayananda Sagar Hospital (15.6 km)</span><br />
              Avg Historical Transit: <span className="text-amber-400 font-semibold">32 min &rarr; Target: 11 min</span>
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded text-xs font-bold ${language === 'en' ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('kn')}
                className={`px-2 py-1 rounded text-xs font-bold ${language === 'kn' ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                ಕನ್ನಡ
              </button>
            </div>
          </div>

        </div>

        {/* Bottom credits */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px]">
          <p>© 2026 SEHAT-LINK. Open Rural Healthcare Initiative. Built with React, Vite & Tailwind CSS.</p>
          <div className="flex items-center space-x-4 mt-2 sm:mt-0">
            <button onClick={() => navigateTo('about')} className="hover:underline">About Project</button>
            <button onClick={() => navigateTo('reports')} className="hover:underline">Reports & CSV</button>
            <button onClick={() => navigateTo('settings')} className="hover:underline">Offline Settings</button>
          </div>
        </div>

      </div>
    </footer>
  );
};
