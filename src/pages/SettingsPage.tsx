import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Settings as SettingsIcon,
  Globe,
  Wifi,
  WifiOff,
  Shield,
  RotateCcw,
  CheckCircle,
  Eye,
  AlertTriangle,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const {
    language,
    setLanguage,
    isOffline,
    setIsOffline,
    resetDemoData,
    currentUser,
  } = useApp();

  const [savedMsg, setSavedMsg] = useState(false);

  const handleTriggerSave = () => {
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex items-center space-x-3 pb-4 border-b border-slate-200">
        <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
          <SettingsIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Settings & Connectivity Controls
          </h1>
          <p className="text-xs text-slate-500">
            Configure localization, offline mode simulation, privacy consent, and demo state.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        
        {/* Language Selection */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2">
            <Globe className="w-5 h-5 text-teal-600" />
            <h3 className="font-extrabold text-slate-900 text-sm">Interface Language (ಸ್ಥಳೀಯ ಭಾಷೆ)</h3>
          </div>
          <p className="text-xs text-slate-500">
            Switch between English and Kannada natively across all pages, instructions, and emergency buttons.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={() => {
                setLanguage('en');
                handleTriggerSave();
              }}
              className={`p-4 rounded-2xl border text-left font-bold text-xs transition-all ${
                language === 'en'
                  ? 'border-teal-600 bg-teal-50 text-teal-900 ring-2 ring-teal-500/20'
                  : 'border-slate-200 hover:border-slate-300 text-slate-700'
              }`}
            >
              <div className="font-black text-sm">English</div>
              <p className="text-[11px] text-slate-500 font-normal mt-0.5">Standard English Interface</p>
            </button>

            <button
              onClick={() => {
                setLanguage('kn');
                handleTriggerSave();
              }}
              className={`p-4 rounded-2xl border text-left font-bold text-xs transition-all ${
                language === 'kn'
                  ? 'border-teal-600 bg-teal-50 text-teal-900 ring-2 ring-teal-500/20'
                  : 'border-slate-200 hover:border-slate-300 text-slate-700'
              }`}
            >
              <div className="font-black text-sm">ಕನ್ನಡ (Kannada)</div>
              <p className="text-[11px] text-slate-500 font-normal mt-0.5">ಕರ್ನಾಟಕ ಗ್ರಾಮೀಣ ಸ್ಥಳೀಯ ಇಂಟರ್ಫೇಸ್</p>
            </button>
          </div>
        </div>

        {/* Offline Emergency Mode Simulation (Spec 9) */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {isOffline ? (
                <WifiOff className="w-5 h-5 text-red-600 animate-pulse" />
              ) : (
                <Wifi className="w-5 h-5 text-emerald-600" />
              )}
              <h3 className="font-extrabold text-slate-900 text-sm">
                Offline Resilience Simulation Toggle
              </h3>
            </div>
            <span className={`px-2.5 py-0.5 rounded text-[10px] font-black ${
              isOffline ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {isOffline ? 'OFFLINE ACTIVE' : 'ONLINE'}
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Test how the application behaves in remote areas where cell towers are offline. When enabled, emergency drafts are queued locally, phone call buttons to 108 remain accessible, and transparent disclaimers notify the user that web responders cannot be alerted until network returns.
          </p>

          <div className="pt-2">
            <button
              onClick={() => {
                setIsOffline(!isOffline);
                handleTriggerSave();
              }}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-sm transition-colors ${
                isOffline
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-red-600 text-white hover:bg-red-700'
              }`}
            >
              {isOffline ? 'Restore Online Network' : 'Simulate Offline Mode'}
            </button>
          </div>
        </div>

        {/* Reset Demo Seed Data */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-slate-800">
            <RotateCcw className="w-5 h-5 text-amber-600" />
            <h3 className="font-extrabold text-slate-900 text-sm">Demo Data Factory Reset</h3>
          </div>
          <p className="text-xs text-slate-500">
            Restore sample accounts, vehicle positions, vitals readings, and emergency dispatches to initial exhibition seed state.
          </p>

          <button
            onClick={resetDemoData}
            className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
          >
            Reset All Demo Data
          </button>
        </div>

        {savedMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-in fade-in">
            <CheckCircle className="w-4 h-4" />
            <span>Settings saved successfully.</span>
          </div>
        )}

      </div>

    </div>
  );
};
