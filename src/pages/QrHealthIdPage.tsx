import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import {
  QrCode,
  Download,
  Printer,
  ShieldCheck,
  Heart,
  Share2,
  Lock,
  ExternalLink,
  Eye,
} from 'lucide-react';

export const QrHealthIdPage: React.FC = () => {
  const { patients, currentUser } = useApp();

  const patient = patients.find(p => p.name.includes('Jayamma')) || patients[0];

  const [isProtectedViewOpen, setIsProtectedViewOpen] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Payload encoded inside the QR code
  const qrPayload = JSON.stringify({
    schema: 'SEHAT-LINK-HEALTH-ID-V1',
    patientId: patient.id,
    name: patient.name,
    age: patient.age,
    bloodGroup: patient.bloodGroup,
    emergencyContact: patient.emergencyContact,
    allergies: patient.allergies,
    conditions: patient.chronicConditions,
    abhaId: '91-4821-9012-3841',
  });

  const handleDownloadQr = () => {
    const svgElement = document.getElementById('sehat-health-qr');
    if (!svgElement) return;

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');

      const downloadLink = document.createElement('a');
      downloadLink.download = `SEHAT_HEALTH_ID_${patient.name}.png`;
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 2000);
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="text-center space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
          Digital Rural Health Card
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Smart Health ID & Emergency QR
        </h1>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Scan this card at any PHC, kiosk, or ambulance to instantly review life-saving medical history.
        </p>
      </div>

      {/* Physical Smart Health Card (Printable Layout) */}
      <div className="relative max-w-lg mx-auto bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-teal-500 overflow-hidden">
        {/* Holographic Watermark */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 bg-teal-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative z-10 space-y-6">
          
          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-teal-800/60 pb-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-500 text-slate-950 font-black flex items-center justify-center">
                +
              </div>
              <div>
                <h3 className="font-extrabold text-sm tracking-tight text-white leading-none">SEHAT-LINK</h3>
                <span className="text-[9px] text-teal-400 font-bold uppercase tracking-wider">Karnataka Rural Health Grid</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono font-bold text-teal-300">ABHA COMPLIANT</span>
              <span className="block text-[9px] text-slate-400">ID: 91-4821-9012</span>
            </div>
          </div>

          {/* QR Code & Basic Bio */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            
            {/* The QR Code */}
            <div className="p-3 bg-white rounded-2xl shadow-inner border-2 border-teal-400 flex flex-col items-center">
              <QRCodeSVG
                id="sehat-health-qr"
                value={qrPayload}
                size={140}
                level="H"
                includeMargin={false}
              />
              <span className="text-[9px] font-bold text-slate-700 mt-1 uppercase">Scan for Profile</span>
            </div>

            {/* Vital Patient Details */}
            <div className="flex-1 space-y-2 text-center sm:text-left">
              <div>
                <span className="text-[10px] text-teal-300 uppercase font-bold tracking-wider">Patient Name</span>
                <h2 className="text-xl font-black text-white">{patient.name}</h2>
              </div>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 text-xs">
                <span className="px-2 py-0.5 rounded bg-teal-900/80 border border-teal-600 text-teal-200 font-bold">
                  Age: {patient.age}
                </span>
                <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-500 text-red-200 font-black">
                  Blood: {patient.bloodGroup}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Emergency Contact</span>
                <p className="text-xs font-bold text-slate-200">
                  {patient.emergencyContact.name}: {patient.emergencyContact.phone}
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Card Footer */}
          <div className="pt-3 border-t border-teal-800/60 flex items-center justify-between text-[10px] text-teal-300">
            <span>Known Allergies: <strong>Penicillin, Sulfa</strong></span>
            <span>Emergency Only Sharing Active</span>
          </div>

        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 no-print">
        <button
          onClick={handleDownloadQr}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>{downloadSuccess ? 'Downloaded!' : 'Download QR Image'}</span>
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span>Print Physical Card</span>
        </button>

        <button
          onClick={() => setIsProtectedViewOpen(!isProtectedViewOpen)}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-xs shadow-sm transition-colors"
        >
          <Eye className="w-4 h-4 text-teal-600" />
          <span>{isProtectedViewOpen ? 'Hide Protected Profile' : 'Test Scanned Profile View'}</span>
        </button>
      </div>

      {/* Protected Profile View Modal/Section (Simulates scanning the QR) */}
      {isProtectedViewOpen && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-teal-500 shadow-xl space-y-5 animate-in fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="font-extrabold text-slate-900 text-sm">
                Protected Emergency Profile (QR Decoded)
              </h3>
            </div>
            <span className="text-[10px] font-bold text-slate-400">Read-Only View</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-400 block mb-1">Critical Conditions</span>
              <p className="font-bold text-slate-800">{patient.chronicConditions.join(', ')}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200">
              <span className="font-bold text-red-700 block mb-1">Medication Alerts</span>
              <p className="font-bold text-red-900">Allergic to: {patient.allergies.join(', ')}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-400 block mb-1">Active Prescriptions</span>
              <p className="text-slate-700">{patient.medications.join(' • ')}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-400 block mb-1">Assigned Physician & Clinic</span>
              <p className="text-slate-700">{patient.assignedDoctor}</p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-teal-50 text-teal-900 text-xs">
            🔒 Privacy Guard: Sensitive financial and non-emergency psychological notes are withheld under user consent rules.
          </div>
        </div>
      )}

    </div>
  );
};
