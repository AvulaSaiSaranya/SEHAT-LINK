import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileSpreadsheet,
  Download,
  Printer,
  Calendar,
  Building2,
  CheckCircle,
  FileText,
  Activity,
  Truck,
  Heart,
} from 'lucide-react';
import { exportToCsv } from '../utils/exportCsv';

export const ReportsPage: React.FC = () => {
  const {
    emergencyCases,
    vitals,
    vehicles,
    patients,
    healthVisits,
  } = useApp();

  const [selectedReportType, setSelectedReportType] = useState('emergency');

  const reportTypes = [
    { id: 'emergency', label: 'Emergency Response Report', icon: Activity },
    { id: 'vitals', label: 'BP & Diabetes Chronic Care Report', icon: Heart },
    { id: 'transport', label: 'Community Transport Grid Report', icon: Truck },
    { id: 'assessment', label: 'Village Healthcare Assessment Report', icon: FileSpreadsheet },
    { id: 'monthly', label: 'Monthly Healthcare Activity Report', icon: Calendar },
  ];

  const handleExportCsv = () => {
    if (selectedReportType === 'emergency') {
      exportToCsv(
        'SEHAT_LINK_EMERGENCY_CASES',
        emergencyCases.map(c => ({
          CaseId: c.id,
          Patient: c.patientName,
          Age: c.patientAge,
          EmergencyType: c.emergencyType,
          Priority: c.priority,
          Status: c.status,
          Driver: c.assignedDriverName || 'None',
          Hospital: c.assignedHospitalName,
          CreatedAt: c.createdAt,
        }))
      );
    } else if (selectedReportType === 'vitals') {
      exportToCsv(
        'SEHAT_LINK_CHRONIC_VITALS',
        vitals.map(v => ({
          ID: v.id,
          Patient: v.patientName,
          SystolicBP: v.systolicBp,
          DiastolicBP: v.diastolicBp,
          BloodSugar: v.bloodSugar,
          SugarType: v.sugarType,
          Pulse: v.pulseRate,
          Date: v.measurementDate,
          LoggedBy: v.recordedBy,
          Alert: v.isAlert ? 'YES' : 'NO',
        }))
      );
    } else if (selectedReportType === 'transport') {
      exportToCsv(
        'SEHAT_LINK_TRANSPORT_GRID',
        vehicles.map(v => ({
          Driver: v.driverName,
          Phone: v.phone,
          VehicleType: v.vehicleType,
          RegNo: v.registrationNumber,
          Capacity: v.capacity,
          Availability: v.availability,
          NightShift: v.nightAvailability ? 'YES' : 'NO',
          DistanceKm: v.distanceKm,
        }))
      );
    } else {
      exportToCsv(
        'SEHAT_LINK_VILLAGE_ASSESSMENT',
        patients.map(p => ({
          PatientID: p.id,
          Name: p.name,
          Age: p.age,
          Gender: p.gender,
          Village: p.village,
          BloodGroup: p.bloodGroup,
          Conditions: p.chronicConditions.join('; '),
          AshaWorker: p.assignedAshaWorker,
        }))
      );
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 no-print">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
            Government & Clinical Documentation
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Healthcare Reports & Audit Generation
          </h1>
          <p className="text-xs text-slate-500">
            Generate formal printable assessment summaries and export raw datasets in standard CSV.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportCsv}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Official Report</span>
          </button>
        </div>
      </div>

      {/* Report Type Selector Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs no-print">
        {reportTypes.map(rt => (
          <button
            key={rt.id}
            onClick={() => setSelectedReportType(rt.id)}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl font-bold whitespace-nowrap transition-colors ${
              selectedReportType === rt.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <rt.icon className="w-4 h-4" />
            <span>{rt.label}</span>
          </button>
        ))}
      </div>

      {/* Printable Formal Document Preview (Spec 21) */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-lg space-y-8 print:border-none print:shadow-none print:p-0">
        
        {/* Letterhead */}
        <div className="flex items-start justify-between border-b-2 border-slate-900 pb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-teal-700 text-white flex items-center justify-center font-black text-xl">
              +
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">SEHAT-LINK HEALTHCARE SYSTEM</h2>
              <p className="text-xs text-slate-600 font-semibold">Rural Emergency Connectivity & Chronic Care Grid</p>
              <p className="text-[11px] text-slate-400">Pilot Territory: Channapatna Hobli, Karnataka (Ref: Dayananda Sagar Corridor)</p>
            </div>
          </div>

          <div className="text-right text-xs space-y-0.5">
            <span className="font-mono font-bold text-slate-900">DOC REF: SL-2026-RPT</span>
            <p className="text-slate-500">Generated: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            <span className="px-2 py-0.5 rounded bg-teal-100 text-teal-800 font-bold text-[10px]">
              CONFIDENTIAL & VERIFIED
            </span>
          </div>
        </div>

        {/* Report Title */}
        <div className="space-y-1">
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">
            {reportTypes.find(r => r.id === selectedReportType)?.label}
          </h3>
          <p className="text-xs text-slate-500">
            Official summary metrics compiled from field ASHA logs, driver telemetry, and hospital admission registries.
          </p>
        </div>

        {/* Summary Executive Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px]">Total Village Pop.</span>
            <p className="font-black text-slate-900 text-lg">184 Citizens</p>
          </div>
          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px]">Elderly At-Risk</span>
            <p className="font-black text-red-600 text-lg">36 Patients (60+)</p>
          </div>
          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px]">Avg Response Time</span>
            <p className="font-black text-amber-600 text-lg">11.4 mins</p>
          </div>
          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px]">Active Vehicles</span>
            <p className="font-black text-emerald-600 text-lg">{vehicles.length} Vehicles</p>
          </div>
        </div>

        {/* Dynamic Table Body depending on report type */}
        {selectedReportType === 'emergency' && (
          <div className="space-y-3">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-800">
              Emergency Case Response Ledger
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-600 uppercase text-[10px]">
                    <th className="pb-2">Case ID</th>
                    <th className="pb-2">Patient</th>
                    <th className="pb-2">Emergency Type</th>
                    <th className="pb-2">Priority</th>
                    <th className="pb-2">Assigned Driver</th>
                    <th className="pb-2">Destination Hospital</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {emergencyCases.map(c => (
                    <tr key={c.id}>
                      <td className="py-2.5 font-mono font-bold text-slate-900">{c.id}</td>
                      <td className="py-2.5 font-medium">{c.patientName} ({c.patientAge})</td>
                      <td className="py-2.5 text-slate-600">{c.emergencyType}</td>
                      <td className="py-2.5 font-bold text-red-700">{c.priority}</td>
                      <td className="py-2.5 text-slate-700">{c.assignedDriverName || 'None'}</td>
                      <td className="py-2.5 text-slate-700">{c.assignedHospitalName}</td>
                      <td className="py-2.5 font-semibold text-teal-800">{c.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedReportType === 'vitals' && (
          <div className="space-y-3">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-800">
              Chronic Care Monitoring Observations (BP & Sugar)
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-600 uppercase text-[10px]">
                    <th className="pb-2">Patient</th>
                    <th className="pb-2">Date</th>
                    <th className="pb-2">Blood Pressure</th>
                    <th className="pb-2">Blood Sugar</th>
                    <th className="pb-2">Pulse</th>
                    <th className="pb-2">Recorded By</th>
                    <th className="pb-2">Alert / Finding</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {vitals.map(v => (
                    <tr key={v.id}>
                      <td className="py-2.5 font-bold text-slate-900">{v.patientName}</td>
                      <td className="py-2.5 text-slate-600">{v.measurementDate}</td>
                      <td className="py-2.5 font-bold text-slate-800">{v.systolicBp}/{v.diastolicBp} mmHg</td>
                      <td className="py-2.5 font-semibold text-slate-800">{v.bloodSugar} mg/dL ({v.sugarType})</td>
                      <td className="py-2.5 text-slate-600">{v.pulseRate} bpm</td>
                      <td className="py-2.5 text-teal-700">{v.recordedBy}</td>
                      <td className="py-2.5 text-slate-600">{v.isAlert ? '⚠️ ' + v.alertReason : 'Normal'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedReportType === 'transport' && (
          <div className="space-y-3">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-800">
              Community Vehicle Fleet Readiness
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-600 uppercase text-[10px]">
                    <th className="pb-2">Driver Name</th>
                    <th className="pb-2">Vehicle Type</th>
                    <th className="pb-2">Reg Number</th>
                    <th className="pb-2">Capacity</th>
                    <th className="pb-2">Night Emergency</th>
                    <th className="pb-2">Availability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {vehicles.map(v => (
                    <tr key={v.id}>
                      <td className="py-2.5 font-bold text-slate-900">{v.driverName}</td>
                      <td className="py-2.5 text-slate-600">{v.vehicleType}</td>
                      <td className="py-2.5 font-mono">{v.registrationNumber}</td>
                      <td className="py-2.5">{v.capacity} Passengers</td>
                      <td className="py-2.5 font-bold text-emerald-700">{v.nightAvailability ? 'YES' : 'NO'}</td>
                      <td className="py-2.5 font-bold text-slate-800">{v.availability}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(selectedReportType === 'assessment' || selectedReportType === 'monthly') && (
          <div className="space-y-3">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-800">
              Village Health Registry & Demographics
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-600 uppercase text-[10px]">
                    <th className="pb-2">Patient Name</th>
                    <th className="pb-2">Age / Gender</th>
                    <th className="pb-2">Blood Group</th>
                    <th className="pb-2">Village Location</th>
                    <th className="pb-2">Diagnosed Chronic Comorbidities</th>
                    <th className="pb-2">Assigned ASHA Guide</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {patients.map(p => (
                    <tr key={p.id}>
                      <td className="py-2.5 font-bold text-slate-900">{p.name}</td>
                      <td className="py-2.5">{p.age} yrs / {p.gender}</td>
                      <td className="py-2.5 font-bold text-red-700">{p.bloodGroup}</td>
                      <td className="py-2.5 text-slate-600">{p.village}</td>
                      <td className="py-2.5 text-slate-700">{p.chronicConditions.join(', ')}</td>
                      <td className="py-2.5 text-teal-700">{p.assignedAshaWorker}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Official Sign-off & Regulatory Footer */}
        <div className="pt-8 border-t border-slate-200 grid grid-cols-2 gap-8 text-xs">
          <div>
            <span className="font-bold text-slate-700 block">ASHA Field Supervisor:</span>
            <p className="text-slate-500 mt-6">Lakshmi Bai, Sub-Centre Channapatna</p>
          </div>
          <div className="text-right">
            <span className="font-bold text-slate-700 block">District Health Officer Verification:</span>
            <p className="text-slate-500 mt-6">Dr. Anand Kumar, Medical Officer</p>
          </div>
        </div>

      </div>

    </div>
  );
};
