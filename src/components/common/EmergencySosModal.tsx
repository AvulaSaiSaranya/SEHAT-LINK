import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  AlertTriangle,
  X,
  MapPin,
  Heart,
  Wind,
  Car,
  Baby,
  Activity,
  Thermometer,
  HelpCircle,
  PhoneCall,
  CheckCircle,
  Sparkles,
} from 'lucide-react';
import type { EmergencyType } from '../../types';
import { evaluateEmergencyTriage } from '../../utils/aiTriage';

export const EmergencySosModal: React.FC = () => {
  const {
    isSosModalOpen,
    setIsSosModalOpen,
    currentUser,
    createEmergencyCase,
    navigateTo,
    t,
  } = useApp();

  const [step, setStep] = useState<'confirm' | 'details'>('confirm');
  const [emergencyType, setEmergencyType] = useState<EmergencyType>('Breathing difficulty');
  const [isConscious, setIsConscious] = useState<boolean>(true);
  const [isBreathingNormally, setIsBreathingNormally] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>('');
  const [manualAddress, setManualAddress] = useState<string>(
    currentUser.village + ' - Near Banyan Tree Temple'
  );
  const [isGpsLoading, setIsGpsLoading] = useState<boolean>(false);
  const [gpsCoordinates, setGpsCoordinates] = useState<{ lat: number; lng: number }>({
    lat: 12.5204,
    lng: 77.2058,
  });

  if (!isSosModalOpen) return null;

  const handleFetchGps = () => {
    setIsGpsLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          setGpsCoordinates({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          setIsGpsLoading(false);
        },
        () => {
          // Fallback to demo coordinates
          setIsGpsLoading(false);
        },
        { timeout: 4000 }
      );
    } else {
      setIsGpsLoading(false);
    }
  };

  const previewTriage = evaluateEmergencyTriage({
    emergencyType,
    isConscious,
    isBreathingNormally,
    age: currentUser.age || 67,
    notes,
  });

  const emergencyOptions: { type: EmergencyType; label: string; icon: any; color: string }[] = [
    { type: 'Heart-related emergency', label: t.emergency.heart, icon: Heart, color: 'text-red-600 bg-red-50' },
    { type: 'Breathing difficulty', label: t.emergency.breathing, icon: Wind, color: 'text-blue-600 bg-blue-50' },
    { type: 'Accident / injury', label: t.emergency.accident, icon: Car, color: 'text-amber-600 bg-amber-50' },
    { type: 'Pregnancy emergency', label: t.emergency.pregnancy, icon: Baby, color: 'text-rose-600 bg-rose-50' },
    { type: 'Stroke symptoms', label: t.emergency.stroke, icon: Activity, color: 'text-purple-600 bg-purple-50' },
    { type: 'Fever / serious illness', label: t.emergency.fever, icon: Thermometer, color: 'text-orange-600 bg-orange-50' },
    { type: 'Other', label: t.emergency.other, icon: HelpCircle, color: 'text-slate-600 bg-slate-50' },
  ];

  const handleSubmit = () => {
    const caseId = createEmergencyCase({
      patientName: currentUser.name,
      emergencyType,
      isConscious,
      isBreathingNormally,
      notes,
      locationAddress: manualAddress,
      lat: gpsCoordinates.lat,
      lng: gpsCoordinates.lng,
    });

    setIsSosModalOpen(false);
    setStep('confirm');
    navigateTo('tracking', { caseId });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border-4 border-red-500 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-red-600 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight">{t.emergency.sosButton}</h3>
              <p className="text-xs text-red-100">{t.emergency.sosSubtitle}</p>
            </div>
          </div>
          <button
            onClick={() => {
              setIsSosModalOpen(false);
              setStep('confirm');
            }}
            className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Step 1: Confirmation Guard */}
        {step === 'confirm' ? (
          <div className="p-6 text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-red-100 text-red-600 flex items-center justify-center emergency-pulse">
              <AlertTriangle className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-black text-slate-900">{t.emergency.confirmTitle}</h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                {t.emergency.confirmDesc}
              </p>
            </div>

            {/* Direct Calling Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="tel:108"
                className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-red-600 text-white font-extrabold text-sm shadow hover:bg-red-700 transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call 108 Ambulance</span>
              </a>

              <a
                href="tel:+919845067890"
                className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-slate-800 text-white font-bold text-sm shadow hover:bg-slate-900 transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Emergency Contact</span>
              </a>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setIsSosModalOpen(false)}
                className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-100"
              >
                {t.emergency.cancel}
              </button>

              <button
                onClick={() => setStep('details')}
                className="px-6 py-2.5 rounded-xl bg-red-600 text-white font-extrabold text-sm shadow-lg hover:bg-red-700 emergency-pulse"
              >
                Proceed to Triage & Broadcast &rarr;
              </button>
            </div>
          </div>
        ) : (
          /* Step 2: Emergency Triage Questions */
          <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
            
            {/* GPS Location banner */}
            <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2 text-teal-900">
                <MapPin className="w-4 h-4 text-teal-600 flex-shrink-0" />
                <span className="font-semibold truncate">
                  GPS: {gpsCoordinates.lat.toFixed(4)}, {gpsCoordinates.lng.toFixed(4)} (Channapatna)
                </span>
              </div>
              <button
                onClick={handleFetchGps}
                disabled={isGpsLoading}
                className="px-2.5 py-1 rounded bg-teal-600 text-white font-bold hover:bg-teal-700 flex-shrink-0"
              >
                {isGpsLoading ? 'Locating...' : 'Refresh GPS'}
              </button>
            </div>

            {/* Manual Location Landmark */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {t.emergency.manualLocation}
              </label>
              <input
                type="text"
                value={manualAddress}
                onChange={e => setManualAddress(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="e.g. Near Big Banyan Tree Temple, Door 42"
              />
            </div>

            {/* Emergency Type Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-2">
                1. {t.emergency.typeQuestion} <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {emergencyOptions.map(opt => {
                  const Icon = opt.icon;
                  const isSelected = emergencyType === opt.type;
                  return (
                    <button
                      key={opt.type}
                      type="button"
                      onClick={() => setEmergencyType(opt.type)}
                      className={`flex items-center space-x-2.5 p-2.5 rounded-xl text-left text-xs font-semibold border transition-all ${
                        isSelected
                          ? 'border-red-600 bg-red-50 text-red-900 ring-2 ring-red-500/30'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg ${opt.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="truncate">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Consciousness & Breathing Quick Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                <label className="block text-xs font-bold text-slate-800 mb-2">
                  2. {t.emergency.consciousQuestion}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setIsConscious(true)}
                    className={`py-1.5 text-xs font-bold rounded-lg border ${
                      isConscious
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {t.emergency.yes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsConscious(false)}
                    className={`py-1.5 text-xs font-bold rounded-lg border ${
                      !isConscious
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {t.emergency.no} (Unconscious)
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                <label className="block text-xs font-bold text-slate-800 mb-2">
                  3. {t.emergency.breathingQuestion}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setIsBreathingNormally(true)}
                    className={`py-1.5 text-xs font-bold rounded-lg border ${
                      isBreathingNormally
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {t.emergency.yes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsBreathingNormally(false)}
                    className={`py-1.5 text-xs font-bold rounded-lg border ${
                      !isBreathingNormally
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    {t.emergency.no} (Struggling)
                  </button>
                </div>
              </div>
            </div>

            {/* Optional Short Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                4. Patient Condition & Landmark Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder={t.emergency.notesPlaceholder}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>

            {/* AI Triage Urgency Preview */}
            <div className={`p-3.5 rounded-2xl border ${previewTriage.borderClass} ${previewTriage.bgLightClass}`}>
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-teal-600" />
                <span className="text-xs font-black uppercase tracking-wider text-slate-900">
                  AI Emergency Urgency:
                </span>
                <span className={`px-2 py-0.5 rounded text-xs font-black ${previewTriage.colorClass} bg-white shadow-sm`}>
                  {previewTriage.priority} ({previewTriage.priorityLabel})
                </span>
              </div>
              <p className="text-[11px] text-slate-700 mt-1 font-medium leading-tight">
                {previewTriage.reason}
              </p>
              <p className="text-[10px] text-slate-500 mt-1 italic">
                {previewTriage.disclaimer}
              </p>
            </div>

            {/* Submit & Cancel Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setStep('confirm')}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                &larr; Back
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-red-600 text-white font-extrabold text-sm shadow-xl hover:bg-red-700 emergency-pulse transition-transform active:scale-95"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Confirm & Broadcast Emergency Alert</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
