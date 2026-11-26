import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Home,
  AlertCircle,
  Activity,
  Heart,
  QrCode,
  FileText,
  Truck,
  Stethoscope,
  Building2,
  BarChart3,
  MapPin,
  Tv,
  Bell,
  FileSpreadsheet,
  Settings,
  Info,
  Car,
  X,
  PlayCircle,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { activePage, navigateTo, currentUser, t, startEmergencyDemoWorkflow } = useApp();

  const navItems = [
    { id: 'landing', label: t.nav.home, icon: Home, badge: '' },
    { id: 'villager', label: t.nav.villagerDashboard, icon: Heart, badge: 'Elderly' },
    { id: 'tracking', label: t.nav.emergencyTracking, icon: AlertCircle, badge: 'Live', highlight: true },
    { id: 'qr-health-id', label: t.nav.healthProfile, icon: QrCode, badge: 'Digital ID' },
    { id: 'vitals', label: t.nav.vitalsMonitoring, icon: Activity, badge: 'BP/Sugar' },
    { id: 'records', label: t.nav.healthRecords, icon: FileText, badge: '' },
    { id: 'transport', label: t.nav.transport, icon: Truck, badge: 'Night' },
    { id: 'driver', label: t.nav.driverDashboard, icon: Car, badge: 'Driver' },
    { id: 'asha', label: t.nav.ashaDashboard, icon: Stethoscope, badge: 'ASHA' },
    { id: 'hospital', label: t.nav.hospitalDashboard, icon: Building2, badge: 'ER' },
    { id: 'admin', label: t.nav.adminDashboard, icon: BarChart3, badge: 'Govt' },
    { id: 'map', label: t.nav.map, icon: MapPin, badge: 'GIS' },
    { id: 'kiosk', label: t.nav.kiosk, icon: Tv, badge: 'Touch' },
    { id: 'notifications', label: t.nav.notifications, icon: Bell, badge: '' },
    { id: 'reports', label: t.nav.reports, icon: FileSpreadsheet, badge: 'CSV' },
    { id: 'settings', label: t.nav.settings, icon: Settings, badge: '' },
    { id: 'about', label: t.nav.about, icon: Info, badge: '' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 text-slate-100 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="h-16 sm:h-20 flex items-center justify-between px-5 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <span className="w-8 h-8 rounded-lg bg-teal-500 text-slate-950 font-black flex items-center justify-center text-lg shadow-md">
              +
            </span>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-white">SEHAT-LINK</span>
              <span className="block text-[10px] text-teal-400 font-medium">Rural Health Grid</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Guided Demo Shortcut */}
        <div className="p-3 bg-slate-950/60 border-b border-slate-800">
          <button
            onClick={() => {
              startEmergencyDemoWorkflow();
              onClose();
            }}
            className="w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-xs shadow-md hover:from-amber-600 hover:to-orange-600 transition-all"
          >
            <PlayCircle className="w-4 h-4 animate-pulse" />
            <span>Run Emergency Demo</span>
          </button>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  navigateTo(item.id);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-900/30 font-semibold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      isActive
                        ? 'bg-teal-700 text-teal-100'
                        : item.highlight
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* User Footnote */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-xs">
              {currentUser.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] text-teal-400 capitalize truncate">{currentUser.role} • {currentUser.village}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
