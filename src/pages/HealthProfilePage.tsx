import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  User,
  Heart,
  Shield,
  Lock,
  Eye,
  EyeOff,
  Share2,
  FileText,
  AlertCircle,
  Phone,
  Stethoscope,
  Building2,
  CheckCircle,
} from 'lucide-react';

export const HealthProfilePage: React.FC = () => {
  const { patients, currentUser, navigateTo } = useApp();

  const patient = patients.find(p => p.name.includes('Jayamma')) || patients[0];

  const [emergencyOnlyShare, setEmergencyOnlyShare] = useState(patient.consentEmergencySharing);
  const [profileVisibility, setProfileVisibility] = useState<'Restricted' | 'Verified Clinicians Only'>('Verified Clinicians Only');
  const [consentSaved, setConsentSaved] = useState(false);

  const handleSaveConsent = () => {
    setConsentSaved(true);
    setTimeout(() => setConsentSaved(false), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
            Ayushman Bharat Compliant Schema
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Digital Health Profile
          </h1>
          <p className="text-xs text-slate-500">Government of Karnataka Rural Tele-Health Registry</p>
        </div>

        <button
          onClick={() => navigateTo('qr-health-id')}
          className="px-4 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 shadow-sm flex items-center space-x-1.5"
        >
          <span>View QR Card</span>
          <span>&rarr;</span>
        </button>
      </div>

      {/* Main Medical Summary Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        
        {/* Patient Identity */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-teal-100 text-teal-800 font-black text-2xl flex items-center justify-center border border-teal-200">
              {patient.bloodGroup}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">{patient.name}</h2>
              <p className="text-xs text-slate-500">
                Age: {patient.age} • Gender: {patient.gender} • Village: {patient.village}
              </p>
              <p className="text-[11px] font-mono text-teal-700 font-semibold mt-0.5">
                ABHA ID: 91-4821-9012-3841
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              Profile Verified
            </span>
          </div>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Allergies & Drug Cautions */}
          <div className="p-5 rounded-2xl bg-red-50/60 border border-red-200 space-y-3">
            <div className="flex items-center space-x-2 text-red-800 font-extrabold text-xs uppercase tracking-wider">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <span>Known Drug Allergies (Critical)</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {patient.allergies.map(al => (
                <span
                  key={al}
                  className="px-2.5 py-1 rounded-lg bg-red-100 text-red-800 text-xs font-bold border border-red-300"
                >
                  ⚠️ {al}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-red-700">
              Emergency responders must NOT administer beta-lactam penicillin class drugs.
            </p>
          </div>

          {/* Chronic Conditions */}
          <div className="p-5 rounded-2xl bg-teal-50/60 border border-teal-200 space-y-3">
            <div className="flex items-center space-x-2 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
              <Heart className="w-4 h-4 text-teal-600" />
              <span>Existing Chronic Conditions</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {patient.chronicConditions.map(c => (
                <span
                  key={c}
                  className="px-2.5 py-1 rounded-lg bg-teal-100 text-teal-800 text-xs font-bold border border-teal-300"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Current Prescriptions & Medications */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center space-x-2 text-slate-800 font-extrabold text-xs uppercase tracking-wider">
              <FileText className="w-4 h-4 text-slate-600" />
              <span>Current Daily Medications</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {patient.medications.map(med => (
                <li key={med} className="flex items-start space-x-2">
                  <span className="text-teal-600 font-bold">•</span>
                  <span>{med}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency Contacts & Clinicians */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center space-x-2 text-slate-800 font-extrabold text-xs uppercase tracking-wider">
              <Phone className="w-4 h-4 text-slate-600" />
              <span>Emergency Contacts & Caregivers</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">Primary Contact:</span>
                <span className="font-bold text-slate-900">{patient.emergencyContact.name} ({patient.emergencyContact.phone})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">Assigned ASHA:</span>
                <span className="font-bold text-teal-700">{patient.assignedAshaWorker}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">Primary Hospital:</span>
                <span className="font-bold text-blue-700">{patient.assignedDoctor}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Clinical Notes */}
        <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-1">
          <span className="text-[10px] font-bold uppercase text-amber-800 tracking-wider">
            Clinician & ASHA Community Notes
          </span>
          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            "{patient.notes}"
          </p>
        </div>

      </div>

      {/* Privacy, Data Governance & Consent Settings (Spec 12 & 25) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
          <Shield className="w-5 h-5 text-teal-600" />
          <div>
            <h3 className="font-extrabold text-slate-900 text-sm">Patient Privacy & Emergency Data Consent</h3>
            <p className="text-[11px] text-slate-500">Fine-grained control over personal clinical data</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              <h4 className="font-bold text-slate-800 text-xs">Emergency-Only Information Sharing</h4>
              <p className="text-[11px] text-slate-500">
                When enabled, QR code only reveals vital medical emergency data (blood group, allergies, medications, contacts) without revealing full historical consultations.
              </p>
            </div>
            <input
              type="checkbox"
              checked={emergencyOnlyShare}
              onChange={e => setEmergencyOnlyShare(e.target.checked)}
              className="w-5 h-5 text-teal-600 rounded focus:ring-teal-500"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              <h4 className="font-bold text-slate-800 text-xs">Profile Visibility Scope</h4>
              <p className="text-[11px] text-slate-500">
                Who can view details upon scanning the digital Smart Health ID.
              </p>
            </div>
            <select
              value={profileVisibility}
              onChange={e => setProfileVisibility(e.target.value as any)}
              className="text-xs p-2 rounded-xl border border-slate-300 font-semibold text-slate-700 bg-white"
            >
              <option value="Verified Clinicians Only">Verified Clinicians & ASHA Only</option>
              <option value="Restricted">Strict Pin Protected</option>
              <option value="Public Emergency">Public First-Aid View</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-[11px] text-slate-400">
            Complies with Digital Personal Data Protection (DPDP) Act 2023.
          </span>
          <button
            onClick={handleSaveConsent}
            className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm flex items-center space-x-1.5"
          >
            {consentSaved ? <CheckCircle className="w-4 h-4" /> : null}
            <span>{consentSaved ? 'Preferences Saved' : 'Save Privacy Preferences'}</span>
          </button>
        </div>
      </div>

    </div>
  );
};
