import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  BarChart3,
  Users,
  Truck,
  Heart,
  AlertTriangle,
  Clock,
  Download,
  Calendar,
  Building2,
  FileSpreadsheet,
  CheckCircle2,
  ShieldCheck,
  Search,
  Filter,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { exportToCsv } from '../utils/exportCsv';

export const AdminDashboard: React.FC = () => {
  const {
    emergencyCases,
    vehicles,
    patients,
    facilities,
    auditLogs,
    healthVisits,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'facilities' | 'audit'>('overview');

  // Analytics Metrics
  const totalVillagers = 184; // demo village population
  const totalHealthWorkers = 8;
  const totalDrivers = vehicles.length;
  const availableVehicles = vehicles.filter(v => v.availability === 'Available').length;
  const activeEmergencies = emergencyCases.filter(c => c.status !== 'Case completed' && c.status !== 'Cancelled').length;
  const completedEmergencies = emergencyCases.filter(c => c.status === 'Case completed').length;
  const avgResponseTimeMin = 11.4; // based on recorded demo data
  const chronicPatients = patients.length + 24;

  // Chart data
  const monthlyData = [
    { month: 'Jun', cases: 4, avgMin: 18 },
    { month: 'Jul', cases: 7, avgMin: 16 },
    { month: 'Aug', cases: 6, avgMin: 15 },
    { month: 'Sep', cases: 9, avgMin: 13 },
    { month: 'Oct', cases: 12, avgMin: 12 },
    { month: 'Nov', cases: 14, avgMin: 11 },
  ];

  const emergencyTypeData = [
    { name: 'Breathing Difficulty', count: 6, color: '#0d9488' },
    { name: 'Cardiac / Heart', count: 5, color: '#dc2626' },
    { name: 'Accident / Trauma', count: 4, color: '#f59e0b' },
    { name: 'Pregnancy Obstetric', count: 3, color: '#ec4899' },
    { name: 'Severe Illness', count: 2, color: '#8b5cf6' },
  ];

  const ageGroups = [
    { group: '0-18 yrs', count: 32 },
    { group: '19-45 yrs', count: 68 },
    { group: '46-60 yrs', count: 48 },
    { group: '60+ yrs (Elderly)', count: 36 },
  ];

  const handleExportEmergencyReport = () => {
    exportToCsv(
      'SEHAT_LINK_EMERGENCY_REPORT',
      emergencyCases.map(c => ({
        CaseID: c.id,
        Patient: c.patientName,
        Age: c.patientAge,
        EmergencyType: c.emergencyType,
        Priority: c.priority,
        Status: c.status,
        Driver: c.assignedDriverName || 'None',
        Hospital: c.assignedHospitalName || 'Dayananda Sagar',
        Date: c.createdAt,
      }))
    );
  };

  const handleExportAuditLogs = () => {
    exportToCsv('SEHAT_LINK_AUDIT_LOGS', auditLogs);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
            District Administration & Governance
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            System Administrator Analytics
          </h1>
          <p className="text-xs text-slate-500">
            Real-time telemetry and resource oversight for Channapatna Hobli rural pilot.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportEmergencyReport}
            className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-sm"
          >
            <Download className="w-4 h-4 text-teal-600" />
            <span>Export Cases (CSV)</span>
          </button>
          <button
            onClick={handleExportAuditLogs}
            className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export Audit Trail</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid (Spec 18) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
        
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Registered Villagers</span>
          <p className="text-3xl font-black text-slate-900">{totalVillagers}</p>
          <p className="text-[11px] text-teal-700 font-semibold">100% ABHA Linked</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Available Vehicles</span>
          <p className="text-3xl font-black text-emerald-600">{availableVehicles} / {totalDrivers}</p>
          <p className="text-[11px] text-slate-500 font-semibold">Auto, Car & Vans</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Avg Response Time</span>
          <p className="text-3xl font-black text-amber-600">{avgResponseTimeMin} <span className="text-xs">mins</span></p>
          <p className="text-[11px] text-emerald-700 font-bold">&darr; Reduced from 32 min baseline</p>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Active SOS Alerts</span>
          <p className="text-3xl font-black text-red-600">{activeEmergencies}</p>
          <p className="text-[11px] text-red-700 font-semibold">{completedEmergencies} Completed cases</p>
        </div>

      </div>

      {/* Sub-tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-2 text-xs font-bold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'overview' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Analytics & Charts
        </button>
        <button
          onClick={() => setActiveTab('facilities')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'facilities' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Manage Health Facilities
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'audit' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Immutable Audit Log ({auditLogs.length})
        </button>
      </div>

      {/* Tab 1: Charts & Analytics */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Monthly Emergencies & Response Time Trend */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Monthly Emergency Influx & Response Time</h3>
                <p className="text-[11px] text-slate-500">Correlation showing response times declining with local network</p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="cases" name="Cases Logged" fill="#0d9488" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="avgMin" name="Avg Response Time (Min)" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Emergency Types Breakdown */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Emergency Case Types Breakdown</h3>
                <p className="text-[11px] text-slate-500">Distribution across pilot village cases</p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={emergencyTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={4}
                      dataKey="count"
                    >
                      {emergencyTypeData.map(entry => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Demographic Breakdown */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-900 text-sm">Registered Villager Age Demographics</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              {ageGroups.map(ag => (
                <div key={ag.group} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="font-bold text-slate-500 block mb-1">{ag.group}</span>
                  <span className="text-2xl font-black text-slate-900">{ag.count}</span>
                  <span className="text-[10px] text-slate-400 block mt-1">Villagers</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Health Facilities */}
      {activeTab === 'facilities' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-extrabold text-slate-900 text-sm">Regional Healthcare Facilities Directory</h3>
            <span className="text-xs text-slate-500">Reference: Channapatna Village Core</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px]">
                  <th className="pb-2">Facility Name</th>
                  <th className="pb-2">Level / Type</th>
                  <th className="pb-2">Distance (km)</th>
                  <th className="pb-2">Est. Transit</th>
                  <th className="pb-2">Emergency Beds</th>
                  <th className="pb-2">ICU & Ambulance</th>
                  <th className="pb-2">Contact Phone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {facilities.map(f => (
                  <tr key={f.id} className="hover:bg-slate-50">
                    <td className="py-3 font-bold text-slate-900">{f.name}</td>
                    <td className="py-3 text-slate-600">{f.type}</td>
                    <td className="py-3 font-black text-slate-900">{f.distanceKm} km</td>
                    <td className="py-3 text-teal-700 font-bold">~{f.approxTravelTimeMin} mins</td>
                    <td className="py-3">{f.emergencyBedsAvailable} Beds</td>
                    <td className="py-3">
                      {f.hasIcu ? '✅ ICU Ready' : '❌ No ICU'} • {f.hasAmbulance ? '🚑 Yes' : 'No'}
                    </td>
                    <td className="py-3 font-mono text-slate-600">{f.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Immutable Audit Log */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">System Audit & Telemetry Trail</h3>
              <p className="text-xs text-slate-500">Immutable ledger of emergency triggers, driver dispatches, and role switches</p>
            </div>
            <button
              onClick={handleExportAuditLogs}
              className="px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
            >
              Export CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px]">
                  <th className="pb-2">Timestamp</th>
                  <th className="pb-2">Actor & Role</th>
                  <th className="pb-2">Action</th>
                  <th className="pb-2">Event Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {auditLogs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="py-2.5 font-mono text-slate-500 text-[11px] whitespace-nowrap">
                      {log.timestamp.slice(0, 19).replace('T', ' ')}
                    </td>
                    <td className="py-2.5 font-bold text-slate-900 whitespace-nowrap">
                      {log.actor} <span className="text-[10px] text-teal-700 font-normal">({log.role})</span>
                    </td>
                    <td className="py-2.5 font-mono text-[11px] text-slate-700 font-semibold">
                      {log.action}
                    </td>
                    <td className="py-2.5 text-slate-600 text-[11px]">{log.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
