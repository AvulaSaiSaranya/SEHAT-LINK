import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bell,
  CheckCircle,
  AlertTriangle,
  Heart,
  Truck,
  Building2,
  Trash2,
  Calendar,
  Sparkles,
} from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const {
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    navigateTo,
  } = useApp();

  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = notifications.filter(n => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'emergency') return n.type === 'emergency' || n.priority === 'high';
    if (activeFilter === 'driver') return n.type === 'driver';
    if (activeFilter === 'health') return n.type === 'health_check' || n.type === 'bp_alert';
    if (activeFilter === 'hospital') return n.type === 'hospital';
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
            Real-Time Telemetry Feed
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Notification Centre
          </h1>
          <p className="text-xs text-slate-500">
            Emergency broadcasts, driver dispatch notices, and health checkup reminders.
          </p>
        </div>

        <button
          onClick={markAllNotificationsAsRead}
          className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
        >
          <CheckCircle className="w-4 h-4 text-teal-600" />
          <span>Mark All As Read</span>
        </button>
      </div>

      {/* Filter Tabs (Spec 20) */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
        {[
          { id: 'all', label: 'All Alerts' },
          { id: 'emergency', label: 'Emergency Alerts' },
          { id: 'driver', label: 'Driver Dispatches' },
          { id: 'health', label: 'Health & BP Reminders' },
          { id: 'hospital', label: 'Hospital Pre-Arrival' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-colors ${
              activeFilter === tab.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filtered.length > 0 ? (
          filtered.map(notif => (
            <div
              key={notif.id}
              onClick={() => {
                markNotificationAsRead(notif.id);
                if (notif.relatedCaseId) {
                  navigateTo('tracking', { caseId: notif.relatedCaseId });
                }
              }}
              className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                !notif.isRead
                  ? 'bg-white border-teal-500 shadow-sm ring-1 ring-teal-500/20'
                  : 'bg-white/60 border-slate-200 opacity-80'
              }`}
            >
              <div className="flex items-start space-x-3.5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  notif.type === 'emergency'
                    ? 'bg-red-100 text-red-600'
                    : notif.type === 'bp_alert'
                    ? 'bg-amber-100 text-amber-700'
                    : notif.type === 'driver'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-teal-100 text-teal-700'
                }`}>
                  {notif.type === 'emergency' ? (
                    <AlertTriangle className="w-5 h-5 animate-pulse" />
                  ) : notif.type === 'driver' ? (
                    <Truck className="w-5 h-5" />
                  ) : notif.type === 'hospital' ? (
                    <Building2 className="w-5 h-5" />
                  ) : (
                    <Heart className="w-5 h-5" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm">
                      {notif.title}
                    </h4>
                    {!notif.isRead && (
                      <span className="w-2 h-2 rounded-full bg-teal-600"></span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {notif.message}
                  </p>
                  <span className="text-[10px] text-slate-400 font-medium block pt-0.5">
                    {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Click to view details
                  </span>
                </div>
              </div>

              {!notif.isRead && (
                <button
                  onClick={e => {
                    e.stopPropagation();
                    markNotificationAsRead(notif.id);
                  }}
                  className="text-xs text-teal-600 font-bold hover:underline flex-shrink-0"
                >
                  Mark read
                </button>
              )}
            </div>
          ))
        ) : (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 space-y-2">
            <Bell className="w-8 h-8 mx-auto text-slate-300" />
            <h4 className="font-bold text-slate-700 text-sm">No Notifications in this filter</h4>
            <p className="text-xs text-slate-400">All alerts are up to date.</p>
          </div>
        )}
      </div>

    </div>
  );
};
