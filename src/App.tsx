import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { BottomNav } from './components/layout/BottomNav';
import { DemoBanner } from './components/layout/DemoBanner';
import { OfflineBanner } from './components/layout/OfflineBanner';
import { Footer } from './components/layout/Footer';
import { EmergencySosModal } from './components/common/EmergencySosModal';
import { VoiceSosModal } from './components/common/VoiceSosModal';
import { InteractiveDemoModal } from './components/common/InteractiveDemoModal';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { VillagerDashboard } from './pages/VillagerDashboard';
import { EmergencyTrackingPage } from './pages/EmergencyTrackingPage';
import { HealthProfilePage } from './pages/HealthProfilePage';
import { QrHealthIdPage } from './pages/QrHealthIdPage';
import { HealthRecordsPage } from './pages/HealthRecordsPage';
import { VitalsMonitoringPage } from './pages/VitalsMonitoringPage';
import { TransportNetworkPage } from './pages/TransportNetworkPage';
import { DriverDashboard } from './pages/DriverDashboard';
import { AshaDashboard } from './pages/AshaDashboard';
import { HospitalDashboard } from './pages/HospitalDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { HealthcareGapMapPage } from './pages/HealthcareGapMapPage';
import { EmergencyKioskPage } from './pages/EmergencyKioskPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { AboutPage } from './pages/AboutPage';

const AppContent: React.FC = () => {
  const { activePage } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderCurrentPage = () => {
    switch (activePage) {
      case 'landing':
        return <LandingPage />;
      case 'login':
        return <LoginPage />;
      case 'villager':
        return <VillagerDashboard />;
      case 'tracking':
        return <EmergencyTrackingPage />;
      case 'profile':
        return <HealthProfilePage />;
      case 'qr-health-id':
        return <QrHealthIdPage />;
      case 'records':
        return <HealthRecordsPage />;
      case 'vitals':
        return <VitalsMonitoringPage />;
      case 'transport':
        return <TransportNetworkPage />;
      case 'driver':
        return <DriverDashboard />;
      case 'asha':
        return <AshaDashboard />;
      case 'hospital':
        return <HospitalDashboard />;
      case 'admin':
        return <AdminDashboard />;
      case 'map':
        return <HealthcareGapMapPage />;
      case 'kiosk':
        return <EmergencyKioskPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <LandingPage />;
    }
  };

  const isKiosk = activePage === 'kiosk';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-teal-100 selection:text-teal-900">
      
      {/* Top Notification & Demo Banners */}
      {!isKiosk && <DemoBanner />}
      <OfflineBanner />

      {/* Main Top Header Navbar */}
      {!isKiosk && (
        <Navbar
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />
      )}

      {/* App Body with Desktop Sidebar */}
      <div className="flex-1 flex">
        {/* Sidebar for Navigation (Desktop & Mobile Drawer) */}
        {!isKiosk && (
          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Dynamic Page Content */}
        <main
          className={`flex-1 transition-all duration-300 pb-20 lg:pb-12 ${
            !isKiosk ? 'lg:pl-64' : ''
          }`}
        >
          {renderCurrentPage()}
        </main>
      </div>

      {/* Mobile Ergonomic Bottom Bar */}
      {!isKiosk && (
        <BottomNav onOpenMenu={() => setIsSidebarOpen(true)} />
      )}

      {/* Professional Footer */}
      {!isKiosk && (
        <div className="lg:pl-64">
          <Footer />
        </div>
      )}

      {/* Global Interactive Modals */}
      <EmergencySosModal />
      <VoiceSosModal />
      <InteractiveDemoModal />

    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
