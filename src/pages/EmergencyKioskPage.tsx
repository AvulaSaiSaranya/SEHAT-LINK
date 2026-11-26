import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Tv,
  AlertTriangle,
  QrCode,
  PhoneCall,
  Mic,
  Truck,
  Heart,
  Stethoscope,
  Volume2,
  HelpCircle,
  Eye,
  CheckCircle,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export const EmergencyKioskPage: React.FC = () => {
  const {
    setIsSosModalOpen,
    setIsVoiceSosOpen,
    facilities,
    vehicles,
    navigateTo,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'touchscreen' | 'physical_preview'>('touchscreen');
  const [highContrast, setHighContrast] = useState(false);
  const [kioskLanguage, setKioskLanguage] = useState<'kn' | 'en'>('kn');

  const availableDrivers = vehicles.filter(v => v.availability === 'Available');

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 transition-colors ${
      highContrast ? 'bg-black text-yellow-300' : 'bg-slate-100 text-slate-900'
    }`}>
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Kiosk Mode Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm text-xs">
          <div className="flex items-center space-x-2">
            <Tv className="w-5 h-5 text-teal-600" />
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">
                Village Emergency Point (Kiosk Mode)
              </h3>
              <p className="text-[11px] text-slate-500">
                Panchayat Kiosk installed at Channapatna Village Core
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* High Contrast Toggle (Spec 17) */}
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`px-3 py-1.5 rounded-xl font-bold border transition-colors ${
                highContrast
                  ? 'bg-yellow-400 text-black border-yellow-500 font-black'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-300'
              }`}
            >
              High Contrast: {highContrast ? 'ON' : 'OFF'}
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setKioskLanguage(kioskLanguage === 'kn' ? 'en' : 'kn')}
              className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-black"
            >
              {kioskLanguage === 'kn' ? 'ಕನ್ನಡ (Kannada)' : 'English'}
            </button>

            {/* Preview physical kiosk mockup */}
            <button
              onClick={() => setActiveTab(activeTab === 'touchscreen' ? 'physical_preview' : 'touchscreen')}
              className="px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold"
            >
              {activeTab === 'touchscreen' ? 'Exhibition 3D Kiosk Preview' : 'Back to Touch UI'}
            </button>
          </div>
        </div>

        {/* Tab 1: Touchscreen Layout (Spec 17) */}
        {activeTab === 'touchscreen' && (
          <div className={`p-6 sm:p-10 rounded-3xl border-4 shadow-2xl space-y-8 ${
            highContrast
              ? 'bg-black border-yellow-400'
              : 'bg-white border-teal-500'
          }`}>
            
            {/* Kiosk Header */}
            <div className="text-center space-y-2">
              <span className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                highContrast ? 'bg-yellow-400 text-black' : 'bg-red-600 text-white'
              }`}>
                {kioskLanguage === 'kn' ? 'ಗ್ರಾಮ ತುರ್ತು ನೆರವು ಕೇಂದ್ರ' : '24x7 Village Emergency Point'}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
                {kioskLanguage === 'kn'
                  ? 'ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯ ಬೇಕೇ?'
                  : 'Need Emergency Medical Help?'}
              </h1>
              <p className={`text-sm sm:text-base ${highContrast ? 'text-yellow-200' : 'text-slate-600'}`}>
                {kioskLanguage === 'kn'
                  ? 'ದೊಡ್ಡ ಕೆಂಪು ಬಟನ್ ಒತ್ತಿರಿ ಅಥವಾ ಮೈಕ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ'
                  : 'Tap the large button below or use voice to alert responders instantly.'}
              </p>
            </div>

            {/* HUGE EMERGENCY SOS TOUCH BUTTON */}
            <div className="flex justify-center">
              <button
                onClick={() => setIsSosModalOpen(true)}
                className={`w-full max-w-xl py-8 sm:py-12 rounded-3xl text-white font-black text-2xl sm:text-4xl shadow-2xl transition-transform active:scale-95 flex items-center justify-center space-x-4 ${
                  highContrast
                    ? 'bg-red-600 border-4 border-yellow-300 emergency-pulse'
                    : 'bg-red-600 hover:bg-red-700 emergency-pulse'
                }`}
              >
                <AlertTriangle className="w-10 h-10 sm:w-14 sm:h-14 animate-bounce" />
                <span>
                  {kioskLanguage === 'kn' ? 'ತುರ್ತು SOS ಒತ್ತಿ' : 'ONE-TOUCH SOS'}
                </span>
              </button>
            </div>

            {/* 4 Large Touch Buttons for Villagers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Voice Assistance */}
              <button
                onClick={() => setIsVoiceSosOpen(true)}
                className={`p-6 rounded-2xl border-2 text-left space-y-2 transition-all hover:scale-102 ${
                  highContrast
                    ? 'bg-slate-900 border-yellow-400 text-yellow-300'
                    : 'bg-teal-50 border-teal-300 text-teal-900'
                }`}
              >
                <Mic className="w-8 h-8 text-teal-600" />
                <h4 className="text-lg font-black">
                  {kioskLanguage === 'kn' ? 'ಧ್ವನಿ ಸಹಾಯ (Voice)' : 'Voice SOS'}
                </h4>
                <p className="text-xs">
                  {kioskLanguage === 'kn' ? '"ನನಗೆ ಸಹಾಯ ಬೇಕು" ಎಂದು ಹೇಳಿ' : 'Say "Help me" in Kannada / English'}
                </p>
              </button>

              {/* Call 108 */}
              <a
                href="tel:108"
                className={`p-6 rounded-2xl border-2 text-left space-y-2 transition-all hover:scale-102 ${
                  highContrast
                    ? 'bg-slate-900 border-yellow-400 text-yellow-300'
                    : 'bg-red-50 border-red-300 text-red-900'
                }`}
              >
                <PhoneCall className="w-8 h-8 text-red-600" />
                <h4 className="text-lg font-black">
                  {kioskLanguage === 'kn' ? '108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಕರೆ' : 'Call 108 Direct'}
                </h4>
                <p className="text-xs">
                  {kioskLanguage === 'kn' ? 'ಸರ್ಕಾರಿ ತುರ್ತು ವಾಹನ' : 'Govt Emergency Ambulance'}
                </p>
              </a>

              {/* Call ASHA Lakshmi */}
              <a
                href="tel:+919448012345"
                className={`p-6 rounded-2xl border-2 text-left space-y-2 transition-all hover:scale-102 ${
                  highContrast
                    ? 'bg-slate-900 border-yellow-400 text-yellow-300'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-900'
                }`}
              >
                <Stethoscope className="w-8 h-8 text-emerald-600" />
                <h4 className="text-lg font-black">
                  {kioskLanguage === 'kn' ? 'ಆಶಾ ಲಕ್ಷ್ಮೀ ಕರೆ' : 'Call ASHA Nurse'}
                </h4>
                <p className="text-xs">
                  {kioskLanguage === 'kn' ? 'ಸ್ಥಳೀಯ ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತೆ' : 'Local Village Health Worker'}
                </p>
              </a>

              {/* Nearest Auto Ramesh */}
              <a
                href="tel:+919845067890"
                className={`p-6 rounded-2xl border-2 text-left space-y-2 transition-all hover:scale-102 ${
                  highContrast
                    ? 'bg-slate-900 border-yellow-400 text-yellow-300'
                    : 'bg-amber-50 border-amber-300 text-amber-900'
                }`}
              >
                <Truck className="w-8 h-8 text-amber-600" />
                <h4 className="text-lg font-black">
                  {kioskLanguage === 'kn' ? 'ಗ್ರಾಮ ಆಟೋ ಚಾಲಕ' : 'Local Auto Driver'}
                </h4>
                <p className="text-xs">
                  {kioskLanguage === 'kn' ? 'ರಮೇಶ್ ಗೌಡ (KA-05)' : 'Ramesh Gowda (4 mins away)'}
                </p>
              </a>

            </div>

            {/* First-Aid Emergency Guidance Box */}
            <div className={`p-6 rounded-3xl border ${
              highContrast ? 'border-yellow-400 bg-slate-950' : 'border-slate-200 bg-slate-50'
            } space-y-3`}>
              <h3 className="font-black text-sm uppercase tracking-wider">
                {kioskLanguage === 'kn' ? 'ತ್ವರಿತ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಮಾಹಿತಿ' : 'Instant Offline First-Aid Advice'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
                <div className="p-3 rounded-xl bg-white/10 border border-white/20">
                  <strong>1. Chest Pain / Heart:</strong> Keep patient seated upright. Loosen tight clothes. Do NOT allow patient to walk.
                </div>
                <div className="p-3 rounded-xl bg-white/10 border border-white/20">
                  <strong>2. Bleeding / Trauma:</strong> Press clean cloth firmly on the wound. Elevate injured limb if possible.
                </div>
                <div className="p-3 rounded-xl bg-white/10 border border-white/20">
                  <strong>3. Unconscious:</strong> Turn patient onto their side (recovery position) to keep airway open.
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Exhibition Physical Kiosk Preview */}
        {activeTab === 'physical_preview' && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6 text-center animate-in fade-in">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Hardware Architecture Prototype
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Physical Village Emergency Kiosk Concept
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
              Solar-powered, weatherproof standalone terminal installed at Gram Panchayat offices and village temples.
            </p>

            <div className="max-w-md mx-auto p-8 rounded-3xl bg-slate-900 text-white border-4 border-teal-500 shadow-2xl space-y-4">
              <div className="w-12 h-2 rounded-full bg-slate-700 mx-auto"></div>
              <div className="p-6 rounded-2xl bg-teal-950/80 border border-teal-700 space-y-2">
                <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center mx-auto emergency-pulse">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h4 className="font-black text-base">SEHAT-LINK KIOSK TERMINAL</h4>
                <p className="text-[10px] text-teal-200">Solar Battery Backup + 4G LTE + Satellite LoRa Mesh Fallback</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-left">
                <div className="p-2 rounded bg-slate-800 border border-slate-700">
                  • 21-inch Touchscreen
                </div>
                <div className="p-2 rounded bg-slate-800 border border-slate-700">
                  • Kannada Voice Unit
                </div>
                <div className="p-2 rounded bg-slate-800 border border-slate-700">
                  • Direct GSM 108 Dialler
                </div>
                <div className="p-2 rounded bg-slate-800 border border-slate-700">
                  • First-Aid Kit Locker
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setActiveTab('touchscreen')}
                className="px-6 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs"
              >
                &larr; Switch Back to Interactive Touchscreen
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
