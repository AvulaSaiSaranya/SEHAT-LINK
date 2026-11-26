import React from 'react';
import { useApp } from '../../context/AppContext';
import { WifiOff, PhoneCall, RefreshCw, AlertCircle } from 'lucide-react';

export const OfflineBanner: React.FC = () => {
  const { isOffline, setIsOffline, offlineQueue } = useApp();

  if (!isOffline && offlineQueue.length === 0) return null;

  return (
    <div className="bg-red-600 text-white py-2.5 px-4 shadow-md text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
        <div className="flex items-center space-x-2">
          <WifiOff className="w-5 h-5 flex-shrink-0 animate-bounce" />
          <div>
            <span className="font-extrabold tracking-wide uppercase">OFFLINE EMERGENCY MODE</span>
            <span className="mx-2">•</span>
            <span className="text-red-100">
              Internet connection is unavailable. Responders <span className="underline font-bold">CANNOT receive web alerts</span> until online.
            </span>
            {offlineQueue.length > 0 && (
              <span className="ml-2 inline-block px-2 py-0.5 bg-red-800 rounded font-bold text-xs">
                {offlineQueue.length} Alert Drafts Queued Locally
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2 flex-shrink-0">
          <a
            href="tel:108"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white text-red-700 font-extrabold shadow hover:bg-red-50 transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call 108 Directly</span>
          </a>

          <button
            onClick={() => setIsOffline(false)}
            className="px-2.5 py-1.5 rounded-lg bg-red-700 text-white hover:bg-red-800 text-xs font-semibold flex items-center space-x-1"
            title="Simulate Reconnecting to Internet"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Simulate Online</span>
          </button>
        </div>
      </div>
    </div>
  );
};
