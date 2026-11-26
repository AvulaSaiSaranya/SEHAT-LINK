import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, Heart, AlertTriangle, Truck, Menu } from 'lucide-react';

export const BottomNav: React.FC<{ onOpenMenu: () => void }> = ({ onOpenMenu }) => {
  const { activePage, navigateTo, setIsSosModalOpen } = useApp();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center justify-around shadow-lg">
      <button
        onClick={() => navigateTo('villager')}
        className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-semibold transition-colors ${
          activePage === 'villager' ? 'text-teal-600' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <Home className="w-5 h-5 mb-0.5" />
        <span>Home</span>
      </button>

      <button
        onClick={() => navigateTo('vitals')}
        className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-semibold transition-colors ${
          activePage === 'vitals' ? 'text-teal-600' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <Heart className="w-5 h-5 mb-0.5" />
        <span>Vitals</span>
      </button>

      {/* Floating Center SOS Button */}
      <div className="-mt-6">
        <button
          onClick={() => setIsSosModalOpen(true)}
          className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg hover:bg-red-700 emergency-pulse active:scale-95 transition-transform"
          aria-label="Emergency SOS"
        >
          <AlertTriangle className="w-7 h-7 text-white" />
        </button>
      </div>

      <button
        onClick={() => navigateTo('transport')}
        className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-semibold transition-colors ${
          activePage === 'transport' ? 'text-teal-600' : 'text-slate-500 hover:text-slate-800'
        }`}
      >
        <Truck className="w-5 h-5 mb-0.5" />
        <span>Transport</span>
      </button>

      <button
        onClick={onOpenMenu}
        className="flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-semibold text-slate-500 hover:text-slate-800"
      >
        <Menu className="w-5 h-5 mb-0.5" />
        <span>More</span>
      </button>
    </div>
  );
};
