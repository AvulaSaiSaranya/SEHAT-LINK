import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  PlayCircle,
  PauseCircle,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Truck,
  Building2,
  Stethoscope,
  HeartPulse,
  UserCheck,
  ChevronRight,
  X,
  Sparkles,
} from 'lucide-react';

export const InteractiveDemoModal: React.FC = () => {
  const {
    isDemoWorkflowActive,
    stopEmergencyDemoWorkflow,
    updateEmergencyStatus,
    activeEmergencyCase,
    navigateTo,
    resetDemoData,
  } = useApp();

  const [currentStep, setCurrentStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);

  const demoSteps = [
    {
      step: 1,
      title: 'Villager reports emergency',
      actor: 'Jayamma (Patient, Age 67)',
      description: 'Jayamma triggers SOS for acute breathing difficulty from Channapatna Hobli.',
      role: 'villager',
      icon: HeartPulse,
      color: 'bg-red-500 text-white',
    },
    {
      step: 2,
      title: 'Emergency Case Created',
      actor: 'SEHAT-LINK Core Engine',
      description: 'System registers Case #CASE-2026-9081 with immutable audit timestamp.',
      role: 'admin',
      icon: AlertTriangle,
      color: 'bg-red-600 text-white',
    },
    {
      step: 3,
      title: 'GPS Location Pinpointed',
      actor: 'Geolocation Engine',
      description: 'Coordinates Lat: 12.5204, Lng: 77.2058 verified near Banyan Temple Cross.',
      role: 'villager',
      icon: CheckCircle2,
      color: 'bg-teal-600 text-white',
    },
    {
      step: 4,
      title: 'AI Emergency Triage Prioritization',
      actor: 'AI Clinical Urgency Engine',
      description: 'Evaluated: Respiratory distress + Geriatric HTN history &rarr; Assigned RED (Critical).',
      role: 'admin',
      icon: Sparkles,
      color: 'bg-red-700 text-white',
    },
    {
      step: 5,
      title: 'ASHA Worker Receives Alert',
      actor: 'Lakshmi Bai (Field Nurse)',
      description: 'Lakshmi receives high-priority mobile broadcast with vitals history & location.',
      role: 'asha',
      icon: Stethoscope,
      color: 'bg-teal-700 text-white',
    },
    {
      step: 6,
      title: 'Nearby Community Drivers Notified',
      actor: 'Transport Dispatcher',
      description: 'Broadcast transmitted to 3 nearby registered drivers (Ramesh, Manjunath, Shivanna).',
      role: 'driver',
      icon: Truck,
      color: 'bg-amber-600 text-white',
    },
    {
      step: 7,
      title: 'Driver Accepts Request',
      actor: 'Ramesh Gowda (Auto-Rickshaw)',
      description: 'Ramesh accepts emergency dispatch on his Driver Portal. Vehicle KA-05-EA-8842.',
      role: 'driver',
      icon: UserCheck,
      color: 'bg-emerald-600 text-white',
    },
    {
      step: 8,
      title: 'Patient Transport Status Updates',
      actor: 'SEHAT-LINK Telemetry',
      description: 'Live ETA updated: 4 minutes. Villager tracking screen shows driver en-route.',
      role: 'villager',
      icon: Truck,
      color: 'bg-blue-600 text-white',
    },
    {
      step: 9,
      title: 'Hospital Receives Pre-Arrival Alert',
      actor: 'Tertiary Care Gateway',
      description: 'Pre-arrival alert sent to Dayananda Sagar Emergency Department with patient medical ID.',
      role: 'hospital',
      icon: Building2,
      color: 'bg-blue-700 text-white',
    },
    {
      step: 10,
      title: 'Hospital Acknowledges & Prepares Trauma Bay',
      actor: 'Dayananda Sagar ER Desk',
      description: 'Trauma team acknowledges incoming case. Respiratory resuscitation bay placed on standby.',
      role: 'hospital',
      icon: CheckCircle2,
      color: 'bg-indigo-600 text-white',
    },
    {
      step: 11,
      title: 'Patient Picked Up by Community Driver',
      actor: 'Ramesh Gowda',
      description: 'Patient secured in vehicle. En route to Dayananda Sagar Hospital (15.6 km).',
      role: 'driver',
      icon: Truck,
      color: 'bg-teal-600 text-white',
    },
    {
      step: 12,
      title: 'Patient Arrives at Hospital',
      actor: 'Hospital Emergency Desk',
      description: 'Patient handed over to emergency triage team in under 18 minutes (vs 45 min baseline).',
      role: 'hospital',
      icon: Building2,
      color: 'bg-emerald-700 text-white',
    },
    {
      step: 13,
      title: 'Case Completed & Analytics Updated',
      actor: 'System Admin',
      description: 'Emergency case resolved successfully. Village emergency response metrics refreshed.',
      role: 'admin',
      icon: CheckCircle2,
      color: 'bg-emerald-800 text-white',
    },
  ];

  // Auto-play timer
  useEffect(() => {
    if (!isDemoWorkflowActive || !isPlaying) return;

    const timer = setTimeout(() => {
      if (currentStep < 13) {
        handleStepTransition(currentStep + 1);
      } else {
        setIsPlaying(false);
      }
    }, 3200);

    return () => clearTimeout(timer);
  }, [isDemoWorkflowActive, isPlaying, currentStep]);

  if (!isDemoWorkflowActive) return null;

  const handleStepTransition = (nextStep: number) => {
    setCurrentStep(nextStep);
    const caseId = activeEmergencyCase?.id || 'CASE-2026-9081';

    // Update real case status in reactive store as steps progress
    if (nextStep === 7) {
      updateEmergencyStatus(caseId, 'Driver accepting request', 'Ramesh Gowda (Driver)');
    } else if (nextStep === 8) {
      updateEmergencyStatus(caseId, 'Transport arranged', 'Ramesh Gowda (Driver)', 'Auto KA-05-EA-8842 en-route');
    } else if (nextStep === 9) {
      updateEmergencyStatus(caseId, 'Hospital notified', 'System', 'Pre-arrival notice sent to Dayananda Sagar Hospital');
    } else if (nextStep === 11) {
      updateEmergencyStatus(caseId, 'Patient picked up', 'Ramesh Gowda (Driver)', 'Patient onboard');
    } else if (nextStep === 12) {
      updateEmergencyStatus(caseId, 'Patient arrived', 'Hospital Desk', 'Patient received at trauma bay');
    } else if (nextStep === 13) {
      updateEmergencyStatus(caseId, 'Case completed', 'Dr. S. K. Murthy', 'Stabilized & admitted');
    }
  };

  const activeStepData = demoSteps[currentStep - 1];
  const StepIcon = activeStepData.icon;

  return (
    <div className="fixed bottom-4 right-4 sm:right-6 z-50 w-full max-w-lg bg-slate-900 text-white rounded-3xl shadow-2xl border-2 border-amber-500 overflow-hidden animate-in slide-in-from-bottom-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-5 py-3 text-slate-950 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <PlayCircle className="w-5 h-5 animate-spin" />
          <span className="font-black text-xs sm:text-sm tracking-tight uppercase">
            Live Emergency Demonstration ({currentStep}/13)
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1 rounded bg-black/20 hover:bg-black/40 text-slate-950 font-bold text-xs"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
          </button>
          <button
            onClick={stopEmergencyDemoWorkflow}
            className="p-1 rounded-full text-slate-950 hover:bg-black/20"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 h-1.5">
        <div
          className="bg-amber-400 h-1.5 transition-all duration-500"
          style={{ width: `${(currentStep / 13) * 100}%` }}
        />
      </div>

      {/* Step Body */}
      <div className="p-5 space-y-4">
        <div className="flex items-start space-x-3.5">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg ${activeStepData.color}`}>
            <StepIcon className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Step {activeStepData.step} of 13
              </span>
              <span className="text-[11px] text-slate-400 font-medium">Actor: {activeStepData.actor}</span>
            </div>
            <h4 className="text-sm sm:text-base font-extrabold text-white mt-1 leading-snug">
              {activeStepData.title}
            </h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {activeStepData.description}
            </p>
          </div>
        </div>

        {/* Stepper Controls */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800">
          <button
            onClick={() => handleStepTransition(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white disabled:opacity-30"
          >
            &larr; Prev
          </button>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => {
                navigateTo('tracking');
              }}
              className="text-[11px] text-teal-400 hover:underline font-semibold mr-2"
            >
              View Live Tracker
            </button>
            <button
              onClick={() => {
                setCurrentStep(1);
                handleStepTransition(1);
                setIsPlaying(true);
              }}
              className="p-1.5 text-slate-400 hover:text-white"
              title="Restart Demo"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => handleStepTransition(Math.min(13, currentStep + 1))}
            disabled={currentStep === 13}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs disabled:opacity-30"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
