import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  HeartPulse,
  Globe,
  Bell,
  Mic,
  AlertTriangle,
  PlayCircle,
  Menu,
  X,
  UserCheck,
  WifiOff,
  PhoneCall,
} from 'lucide-react';
import type { UserRole } from '../../types';

export const Navbar: React.FC<{ onToggleSidebar: () => void; isSidebarOpen: boolean }> = ({
  onToggleSidebar,
  isSidebarOpen,
}) => {
  const {
    currentUser,
    switchRole,
    language,
    setLanguage,
    t,
    isOffline,
    notifications,
    navigateTo,
    activePage,
    setIsSosModalOpen,
    setIsVoiceSosOpen,
    startEmergencyDemoWorkflow,
  } = useApp();

  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const roleLabels: Record<UserRole, { title: string; color: string; badge: string }> = {
    villager: { title: 'Villager / Patient', color: 'bg-emerald-100 text-emerald-800', badge: 'Patient' },
    asha: { title: 'ASHA Worker', color: 'bg-teal-100 text-teal-800', badge: 'Healthcare' },
    driver: { title: 'Emergency Driver', color: 'bg-amber-100 text-amber-800', badge: 'Transport' },
    hospital: { title: 'Tertiary Hospital', color: 'bg-blue-100 text-blue-800', badge: 'Emergency ED' },
    admin: { title: 'Administrator', color: 'bg-purple-100 text-purple-800', badge: 'Govt Admin' },
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Left: Mobile hamburger + Brand */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <button
              onClick={() => navigateTo('landing')}
              className="flex items-center space-x-2.5 text-left group"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 flex items-center justify-center text-white shadow-md shadow-teal-600/20 group-hover:scale-105 transition-transform">
                <HeartPulse className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                    SEHAT<span className="text-teal-600">-LINK</span>
                  </span>
                  <span className="hidden md:inline-block px-2 py-0.5 text-[10px] font-semibold bg-teal-50 text-teal-700 border border-teal-200 rounded-full">
                    Rural EMS
                  </span>
                </div>
                <p className="hidden sm:block text-[11px] font-medium text-slate-500 leading-tight">
                  Connected Villages. Faster Care. Safer Lives.
                </p>
              </div>
            </button>
          </div>

          {/* Center-Right Quick Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Run Emergency Demo Button */}
            <button
              onClick={startEmergencyDemoWorkflow}
              className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm hover:from-amber-600 hover:to-orange-600 transition-all hover:scale-102"
              title="Step-by-step complete emergency workflow demo"
            >
              <PlayCircle className="w-4 h-4 animate-pulse" />
              <span>{t.runEmergencyDemo}</span>
            </button>

            {/* Voice SOS Trigger */}
            <button
              onClick={() => setIsVoiceSosOpen(true)}
              className="p-2 sm:px-3 sm:py-2 rounded-xl text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 transition-colors flex items-center space-x-1.5"
              title="Voice SOS (English / Kannada)"
            >
              <Mic className="w-4 h-4 sm:w-5 sm:h-5 text-teal-600" />
              <span className="hidden sm:inline text-xs font-semibold">Voice SOS</span>
            </button>

            {/* Big Emergency SOS Button */}
            <button
              onClick={() => setIsSosModalOpen(true)}
              className="flex items-center space-x-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs sm:text-sm shadow-md hover:bg-red-700 transition-all transform active:scale-95 emergency-pulse"
            >
              <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 animate-bounce" />
              <span>SOS</span>
            </button>

            {/* Offline pill if offline */}
            {isOffline && (
              <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold border border-red-300">
                <WifiOff className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">OFFLINE</span>
              </div>
            )}

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
              title="Toggle Kannada / English"
            >
              <Globe className="w-3.5 h-3.5 text-teal-600" />
              <span>{language === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>

            {/* Notifications Bell */}
            <button
              onClick={() => navigateTo('notifications')}
              className="relative p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className="flex items-center space-x-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl border border-slate-200 hover:border-teal-400 bg-white transition-all text-left"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden bg-slate-200 flex-shrink-0">
                  <img
                    src={currentUser.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'}
                    alt={currentUser.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hidden lg:block">
                  <p className="text-xs font-bold text-slate-800 leading-none">{currentUser.name}</p>
                  <p className="text-[10px] font-semibold text-teal-600 mt-0.5">{roleLabels[currentUser.role]?.title}</p>
                </div>
                <UserCheck className="w-4 h-4 text-slate-400 hidden sm:block" />
              </button>

              {roleMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Switch Demo Account</p>
                    <p className="text-xs text-slate-600 mt-0.5 font-medium">Logged as: {currentUser.name}</p>
                  </div>

                  {(Object.keys(roleLabels) as UserRole[]).map(role => (
                    <button
                      key={role}
                      onClick={() => {
                        switchRole(role);
                        setRoleMenuOpen(false);
                        // automatically route to corresponding dashboard
                        if (role === 'villager') navigateTo('villager');
                        else if (role === 'asha') navigateTo('asha');
                        else if (role === 'driver') navigateTo('driver');
                        else if (role === 'hospital') navigateTo('hospital');
                        else if (role === 'admin') navigateTo('admin');
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 text-xs text-left hover:bg-slate-50 transition-colors ${
                        currentUser.role === role ? 'bg-teal-50 font-bold text-teal-900' : 'text-slate-700'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{roleLabels[role].title}</div>
                        <div className="text-[10px] text-slate-400">
                          {role === 'villager' && 'Jayamma (Age 67, HTN/Sugar)'}
                          {role === 'asha' && 'Lakshmi Bai (Field Nurse)'}
                          {role === 'driver' && 'Ramesh (Auto-Rickshaw KA-05)'}
                          {role === 'hospital' && 'Dayananda Sagar ER Desk'}
                          {role === 'admin' && 'Dr. Anand (District Officer)'}
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${roleLabels[role].color}`}>
                        {roleLabels[role].badge}
                      </span>
                    </button>
                  ))}

                  <div className="border-t border-slate-100 pt-1 mt-1 px-2">
                    <button
                      onClick={() => {
                        navigateTo('login');
                        setRoleMenuOpen(false);
                      }}
                      className="w-full text-center py-1.5 text-xs text-slate-500 hover:text-slate-900 font-medium"
                    >
                      View Role Selector Page
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
