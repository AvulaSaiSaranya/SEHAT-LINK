import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Heart,
  Stethoscope,
  Truck,
  Building2,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Phone,
  KeyRound,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import type { UserRole } from '../types';

export const LoginPage: React.FC = () => {
  const { currentUser, switchRole, navigateTo } = useApp();

  const [activeTab, setActiveTab] = useState<UserRole>('villager');
  const [phoneInput, setPhoneInput] = useState('+91 98451 22341');
  const [otpInput, setOtpInput] = useState('123456');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const demoAccounts = [
    {
      role: 'villager' as UserRole,
      title: 'Villager / Patient',
      name: 'Jayamma',
      details: 'Age: 67 • Village: Channapatna • Conditions: Hypertension, Diabetes',
      phone: '+91 98451 22341',
      icon: Heart,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      destination: 'villager',
    },
    {
      role: 'asha' as UserRole,
      title: 'ASHA Worker / Nurse',
      name: 'Lakshmi Bai',
      details: 'Field Healthcare Worker • Channapatna Sub-Centre',
      phone: '+91 94480 12345',
      icon: Stethoscope,
      color: 'bg-teal-50 text-teal-700 border-teal-200',
      badgeColor: 'bg-teal-100 text-teal-800',
      destination: 'asha',
    },
    {
      role: 'driver' as UserRole,
      title: 'Emergency Transport Provider',
      name: 'Ramesh Gowda',
      details: 'Auto-Rickshaw (KA-05-EA-8842) • Night Shift: Available',
      phone: '+91 98450 67890',
      icon: Truck,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
      badgeColor: 'bg-amber-100 text-amber-800',
      destination: 'driver',
    },
    {
      role: 'hospital' as UserRole,
      title: 'Hospital Emergency Desk',
      name: 'Dayananda Sagar Hospital',
      details: 'Tertiary Trauma & Emergency Department (15.6 km)',
      phone: '080-28437000',
      icon: Building2,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
      badgeColor: 'bg-blue-100 text-blue-800',
      destination: 'hospital',
    },
    {
      role: 'admin' as UserRole,
      title: 'System Administrator',
      name: 'Dr. Anand Kumar',
      details: 'District Health Administration & GIS Resource Coordinator',
      phone: '+91 94490 54321',
      icon: BarChart3,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
      badgeColor: 'bg-purple-100 text-purple-800',
      destination: 'admin',
    },
  ];

  const handleQuickLogin = (role: UserRole, destination: string) => {
    switchRole(role);
    setLoginSuccess(true);
    setTimeout(() => {
      navigateTo(destination);
    }, 400);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOtpSent(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginSuccess(true);
    setTimeout(() => {
      const selected = demoAccounts.find(a => a.role === activeTab);
      navigateTo(selected ? selected.destination : 'villager');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Role-Based Authentication & Demo Selector</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Sign In to SEHAT-LINK
          </h2>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Choose any of the 5 realistic demo accounts below to instantly experience the platform from that stakeholder's viewpoint.
          </p>
        </div>

        {/* 1-Click Instant Demo Accounts (Recommended for Judges) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-slate-900 text-base flex items-center space-x-2">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>Instant 1-Click Demo Login</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Pre-configured verified test personas</p>
            </div>
            <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
              Zero API Keys Needed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {demoAccounts.map(account => {
              const Icon = account.icon;
              const isCurrent = currentUser.role === account.role;
              return (
                <div
                  key={account.role}
                  className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                    isCurrent
                      ? 'border-teal-500 ring-2 ring-teal-500/20 bg-teal-50/30'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className={`p-2 rounded-xl ${account.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{account.name}</h4>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${account.badgeColor}`}>
                            {account.title}
                          </span>
                        </div>
                      </div>
                      {isCurrent && (
                        <span className="text-[10px] font-black text-teal-700 uppercase">Active</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed pt-1">{account.details}</p>
                    <p className="text-[11px] text-slate-400 font-mono">Tel: {account.phone}</p>
                  </div>

                  <div className="pt-4 mt-2 border-t border-slate-100">
                    <button
                      onClick={() => handleQuickLogin(account.role, account.destination)}
                      className="w-full flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-slate-900 hover:bg-teal-700 text-white font-bold text-xs transition-colors shadow-sm"
                    >
                      <span>Login as {account.name.split(' ')[0]}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Simulated Phone + OTP Login Form */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 max-w-lg mx-auto space-y-5">
          <div className="text-center">
            <h4 className="font-extrabold text-slate-900 text-sm">Or Sign In with Mobile Number</h4>
            <p className="text-xs text-slate-500 mt-0.5">Rural OTP verification simulation</p>
          </div>

          {!isOtpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Persona</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['villager', 'asha', 'driver'] as UserRole[]).map(role => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => {
                        setActiveTab(role);
                        const acc = demoAccounts.find(a => a.role === role);
                        if (acc) setPhoneInput(acc.phone);
                      }}
                      className={`py-1.5 text-xs font-bold rounded-lg border capitalize ${
                        activeTab === role
                          ? 'bg-teal-600 text-white border-teal-600'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    value={phoneInput}
                    onChange={e => setPhoneInput(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500"
                    placeholder="+91 98451 22341"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 transition-colors shadow-sm"
              >
                Send Verification OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4 animate-in fade-in">
              <div className="p-3 rounded-xl bg-teal-50 text-teal-800 text-xs font-semibold">
                OTP sent to {phoneInput}. Demo code: <strong className="font-mono">123456</strong>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Enter 6-Digit OTP</label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    maxLength={6}
                    value={otpInput}
                    onChange={e => setOtpInput(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-xs font-mono tracking-widest text-center rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shadow-sm"
              >
                Verify & Enter Portal
              </button>

              <button
                type="button"
                onClick={() => setIsOtpSent(false)}
                className="w-full text-center text-xs text-slate-500 hover:text-slate-800"
              >
                Change Phone Number
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
