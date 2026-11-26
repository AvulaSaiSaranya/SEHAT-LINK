import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Activity,
  Heart,
  Plus,
  AlertTriangle,
  Calendar,
  Clock,
  User,
  ShieldAlert,
  TrendingUp,
  CheckCircle,
  X,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

export const VitalsMonitoringPage: React.FC = () => {
  const { vitals, addVitalsRecord, currentUser, patients } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [systolic, setSystolic] = useState(145);
  const [diastolic, setDiastolic] = useState(92);
  const [bloodSugar, setBloodSugar] = useState(160);
  const [sugarType, setSugarType] = useState<'Fasting' | 'Post-Prandial' | 'Random'>('Post-Prandial');
  const [pulse, setPulse] = useState(78);
  const [notes, setNotes] = useState('');

  // Recharts data format sorted chronologically
  const chartData = [...vitals]
    .reverse()
    .map(v => ({
      date: v.measurementDate.slice(5),
      systolic: v.systolicBp,
      diastolic: v.diastolicBp,
      sugar: v.bloodSugar,
      pulse: v.pulseRate,
    }));

  const handleRecordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addVitalsRecord({
      patientId: 'pat_jayamma_01',
      patientName: 'Jayamma',
      systolicBp: Number(systolic),
      diastolicBp: Number(diastolic),
      bloodSugar: Number(bloodSugar),
      sugarType,
      pulseRate: Number(pulse),
      measurementDate: new Date().toISOString().slice(0, 10),
      measurementTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      recordedBy: currentUser.role === 'asha' ? 'Lakshmi Bai (ASHA)' : 'Self / Family',
      notes,
    });

    setIsModalOpen(false);
    setNotes('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
            Rural Geriatric Monitoring
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            BP & Diabetes Chronic Care Tracker
          </h1>
          <p className="text-xs text-slate-500">
            Monitoring long-term trends for Jayamma (Age 67) • Channapatna Hobli
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Record New Vitals</span>
        </button>
      </div>

      {/* Mandatory Clinician Informational Alert Banner (Spec 14) */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-start space-x-3 text-amber-900 text-xs leading-relaxed">
        <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="font-extrabold block text-sm text-amber-950 mb-0.5">Clinical Informational Notice</strong>
          Measurements outside your configured range may require assessment by a qualified healthcare professional. SEHAT-LINK provides informational alerts only and does not diagnose, prescribe medicine, or make treatment recommendations.
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Latest BP */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Latest BP</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-red-100 text-red-700">
              {vitals[0]?.systolicBp > 140 ? 'Stage 2 Alert' : 'Normal'}
            </span>
          </div>
          <div className="flex items-baseline space-x-1.5 pt-1">
            <span className="text-3xl font-black text-slate-900">
              {vitals[0]?.systolicBp}/{vitals[0]?.diastolicBp}
            </span>
            <span className="text-xs text-slate-400 font-semibold">mmHg</span>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">Target range: &lt; 130/80 mmHg</p>
        </div>

        {/* Latest Blood Sugar */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Blood Glucose</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 text-amber-800">
              {vitals[0]?.sugarType}
            </span>
          </div>
          <div className="flex items-baseline space-x-1.5 pt-1">
            <span className="text-3xl font-black text-slate-900">
              {vitals[0]?.bloodSugar}
            </span>
            <span className="text-xs text-slate-400 font-semibold">mg/dL</span>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">Target fasting: 80–130 mg/dL</p>
        </div>

        {/* Pulse Rate */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Pulse Rate</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800">
              Normal
            </span>
          </div>
          <div className="flex items-baseline space-x-1.5 pt-1">
            <span className="text-3xl font-black text-slate-900">
              {vitals[0]?.pulseRate || 82}
            </span>
            <span className="text-xs text-slate-400 font-semibold">bpm</span>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">Resting target: 60–100 bpm</p>
        </div>

        {/* Logged Readings Count */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase">Monitoring Log</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-teal-100 text-teal-800">
              Regular
            </span>
          </div>
          <div className="flex items-baseline space-x-1.5 pt-1">
            <span className="text-3xl font-black text-slate-900">
              {vitals.length}
            </span>
            <span className="text-xs text-slate-400 font-semibold">Checkups</span>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">ASHA visited 2 days ago</p>
        </div>

      </div>

      {/* Interactive Charts: BP Trend + Blood Sugar Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Blood Pressure Historical Curve */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">Blood Pressure Trend (Systolic & Diastolic)</h3>
              <p className="text-[11px] text-slate-500">Historical readings with 140/90 threshold marker</p>
            </div>
            <Activity className="w-5 h-5 text-red-600" />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[60, 180]} stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="systolic"
                  name="Systolic BP (mmHg)"
                  stroke="#dc2626"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="diastolic"
                  name="Diastolic BP (mmHg)"
                  stroke="#0d9488"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Blood Sugar Curve */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">Blood Glucose History (mg/dL)</h3>
              <p className="text-[11px] text-slate-500">Fasting vs post-prandial glycemic readings</p>
            </div>
            <TrendingUp className="w-5 h-5 text-amber-600" />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[50, 240]} stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Legend />
                <Bar dataKey="sugar" name="Blood Sugar (mg/dL)" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Historical Readings Log Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-extrabold text-slate-900 text-sm">Detailed Vitals Checkup Log</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px]">
                <th className="pb-2">Date & Time</th>
                <th className="pb-2">Blood Pressure</th>
                <th className="pb-2">Blood Glucose</th>
                <th className="pb-2">Pulse</th>
                <th className="pb-2">Logged By</th>
                <th className="pb-2">Notes & Alerts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vitals.map(v => (
                <tr key={v.id} className="hover:bg-slate-50">
                  <td className="py-3 font-semibold text-slate-800">
                    {v.measurementDate} <span className="text-[10px] text-slate-400 block">{v.measurementTime}</span>
                  </td>
                  <td className="py-3 font-bold text-slate-900">
                    <span className={v.systolicBp > 140 ? 'text-red-600' : 'text-slate-800'}>
                      {v.systolicBp}/{v.diastolicBp} mmHg
                    </span>
                  </td>
                  <td className="py-3 font-semibold">
                    <span className={v.bloodSugar > 180 ? 'text-amber-600 font-bold' : 'text-slate-700'}>
                      {v.bloodSugar} mg/dL
                    </span>
                    <span className="text-[10px] text-slate-400 block">{v.sugarType}</span>
                  </td>
                  <td className="py-3 text-slate-600">{v.pulseRate} bpm</td>
                  <td className="py-3 text-teal-700 font-medium">{v.recordedBy}</td>
                  <td className="py-3">
                    {v.isAlert ? (
                      <span className="text-red-600 font-bold text-[11px] flex items-center space-x-1">
                        <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{v.alertReason}</span>
                      </span>
                    ) : (
                      <span className="text-slate-500 text-[11px]">{v.notes || 'Normal reading.'}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record New Vitals Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-sm">Record Patient Vitals</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRecordSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Systolic BP (mmHg)</label>
                  <input
                    type="number"
                    required
                    min={60}
                    max={260}
                    value={systolic}
                    onChange={e => setSystolic(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Diastolic BP (mmHg)</label>
                  <input
                    type="number"
                    required
                    min={40}
                    max={150}
                    value={diastolic}
                    onChange={e => setDiastolic(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Blood Sugar (mg/dL)</label>
                  <input
                    type="number"
                    required
                    min={40}
                    max={500}
                    value={bloodSugar}
                    onChange={e => setBloodSugar(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Test Type</label>
                  <select
                    value={sugarType}
                    onChange={e => setSugarType(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="Fasting">Fasting</option>
                    <option value="Post-Prandial">Post-Prandial</option>
                    <option value="Random">Random</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Pulse Rate (bpm)</label>
                <input
                  type="number"
                  required
                  min={40}
                  max={180}
                  value={pulse}
                  onChange={e => setPulse(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Observation Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="e.g. Advised medicine, verified water intake..."
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 shadow"
                >
                  Save Vitals Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
