import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileText,
  Upload,
  Calendar,
  User,
  Filter,
  Download,
  Eye,
  CheckCircle,
  Plus,
  X,
  Stethoscope,
} from 'lucide-react';

interface RecordItem {
  id: string;
  title: string;
  category: 'Prescription' | 'Lab Report' | 'Discharge Summary' | 'Doctor Note';
  date: string;
  doctor: string;
  facility: string;
  summary: string;
  fileSize: string;
}

export const HealthRecordsPage: React.FC = () => {
  const { currentUser } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [records, setRecords] = useState<RecordItem[]>([
    {
      id: 'rec_01',
      title: 'Cardiology Review & Antihypertensive Prescription',
      category: 'Prescription',
      date: '2026-11-18',
      doctor: 'Dr. S. K. Murthy (Cardiology)',
      facility: 'Dayananda Sagar Hospital',
      summary: 'Advised continuing Telmisartan 40mg and Amlodipine 5mg. Dietary sodium restriction enforced.',
      fileSize: '1.2 MB PDF',
    },
    {
      id: 'rec_02',
      title: 'HbA1c & Fasting Blood Glucose Panel',
      category: 'Lab Report',
      date: '2026-11-10',
      doctor: 'Dr. Priya Rao',
      facility: 'Harohalli Community Diagnostic Centre',
      summary: 'HbA1c: 7.8% (Borderline elevated). Fasting glucose: 142 mg/dL. Renal profile within normal limits.',
      fileSize: '840 KB PDF',
    },
    {
      id: 'rec_03',
      title: 'ASHA Home Health Visit & Geriatric Follow-up',
      category: 'Doctor Note',
      date: '2026-11-05',
      doctor: 'Lakshmi Bai (Field Nurse)',
      facility: 'Channapatna Sub-Centre',
      summary: 'Patient reports mild evening ankle swelling. Checked footwear and educated on hydration.',
      fileSize: '420 KB PDF',
    },
    {
      id: 'rec_04',
      title: 'Emergency Observation & Cardiac Stabilization Summary',
      category: 'Discharge Summary',
      date: '2024-08-14',
      doctor: 'Dr. Anand M.',
      facility: 'Dayananda Sagar Hospital Emergency Bay',
      summary: 'Treated for acute hypertensive urgency with sublingual nitrates. Discharge in stable condition.',
      fileSize: '2.4 MB PDF',
    },
  ]);

  // New record form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<any>('Prescription');
  const [newDoctor, setNewDoctor] = useState('');
  const [newSummary, setNewSummary] = useState('');

  const filteredRecords =
    activeCategory === 'All'
      ? records
      : records.filter(r => r.category === activeCategory);

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const newRec: RecordItem = {
      id: `rec_${Date.now()}`,
      title: newTitle,
      category: newCategory,
      date: new Date().toISOString().slice(0, 10),
      doctor: newDoctor || 'Dr. Clinic Officer',
      facility: 'Channapatna Health Hub',
      summary: newSummary || 'Consultation records uploaded by patient/caregiver.',
      fileSize: '650 KB PDF',
    };

    setRecords([newRec, ...records]);
    setIsUploadModalOpen(false);
    setNewTitle('');
    setNewDoctor('');
    setNewSummary('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
            Document Repository
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Clinical Health Records
          </h1>
          <p className="text-xs text-slate-500">
            Official prescriptions, laboratory panels, and emergency summaries for Jayamma.
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Medical Record</span>
        </button>
      </div>

      {/* Category Filters */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 text-xs">
        {['All', 'Prescription', 'Lab Report', 'Discharge Summary', 'Doctor Note'].map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Records List */}
      <div className="space-y-4">
        {filteredRecords.map(rec => (
          <div
            key={rec.id}
            className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm hover:border-slate-300 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center flex-shrink-0 mt-0.5 border border-teal-100">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {rec.category}
                  </span>
                  <span className="text-xs text-slate-400">• {rec.date}</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                  {rec.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                  {rec.summary}
                </p>
                <div className="text-[11px] text-teal-700 font-semibold pt-1">
                  Issued by: {rec.doctor} • {rec.facility}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 w-full md:w-auto justify-end flex-shrink-0">
              <span className="text-[10px] text-slate-400 font-mono hidden sm:inline mr-2">
                {rec.fileSize}
              </span>
              <button
                onClick={() => alert(`Opening encrypted record: ${rec.title}`)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1"
              >
                <Eye className="w-3.5 h-3.5 text-teal-600" />
                <span>View</span>
              </button>
              <button
                onClick={() => alert(`Simulated download of ${rec.title}`)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-sm">Upload Medical Record</h3>
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddRecord} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Document Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Blood Test Report, Hospital Discharge Note"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                >
                  <option value="Prescription">Prescription</option>
                  <option value="Lab Report">Lab Report</option>
                  <option value="Discharge Summary">Discharge Summary</option>
                  <option value="Doctor Note">Doctor Consultation Note</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Doctor / Health Centre</label>
                <input
                  type="text"
                  value={newDoctor}
                  onChange={e => setNewDoctor(e.target.value)}
                  placeholder="e.g. Dr. S. K. Murthy (Dayananda Sagar)"
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Clinical Summary / Findings</label>
                <textarea
                  rows={3}
                  value={newSummary}
                  onChange={e => setNewSummary(e.target.value)}
                  placeholder="Enter doctor's key recommendations or test findings..."
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="p-4 border-2 border-dashed border-teal-300 rounded-2xl bg-teal-50/50 text-center space-y-1">
                <Upload className="w-6 h-6 text-teal-600 mx-auto" />
                <p className="font-bold text-slate-800 text-xs">Choose PDF or Camera Photo</p>
                <p className="text-[10px] text-slate-400">Up to 10 MB encrypted file upload</p>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 shadow"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
