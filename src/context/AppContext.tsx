import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  User,
  UserRole,
  Language,
  PatientProfile,
  VitalsRecord,
  EmergencyCase,
  EmergencyStatus,
  EmergencyType,
  Vehicle,
  HealthFacility,
  HealthVisit,
  AppNotification,
  AuditLog,
} from '../types';
import {
  DEMO_USERS,
  INITIAL_PATIENT_PROFILES,
  INITIAL_VITALS,
  INITIAL_VEHICLES,
  INITIAL_FACILITIES,
  INITIAL_EMERGENCY_CASES,
  INITIAL_HEALTH_VISITS,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_LOGS,
} from '../data/seedData';
import { evaluateEmergencyTriage } from '../utils/aiTriage';
import { getTranslation } from '../locales';

interface AppContextType {
  currentUser: User;
  switchRole: (role: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: ReturnType<typeof getTranslation>;
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  offlineQueue: any[];
  activePage: string;
  navigateTo: (page: string, params?: any) => void;
  pageParams: any;

  // Data collections
  patients: PatientProfile[];
  vitals: VitalsRecord[];
  addVitalsRecord: (vital: Omit<VitalsRecord, 'id'>) => void;
  vehicles: Vehicle[];
  toggleDriverAvailability: (vehicleId: string, availability: 'Available' | 'Busy' | 'Offline') => void;
  registerVehicle: (veh: Omit<Vehicle, 'id'>) => void;
  facilities: HealthFacility[];
  updateFacilityDistance: (facilityId: string, distanceKm: number) => void;
  healthVisits: HealthVisit[];
  addHealthVisit: (visit: Omit<HealthVisit, 'id'>) => void;
  updateHealthVisitStatus: (visitId: string, status: 'Scheduled' | 'Completed' | 'Pending Follow-up') => void;

  // Emergency Management
  emergencyCases: EmergencyCase[];
  activeEmergencyCase: EmergencyCase | null;
  createEmergencyCase: (params: {
    patientName?: string;
    emergencyType: EmergencyType;
    isConscious: boolean;
    isBreathingNormally: boolean;
    notes?: string;
    locationAddress?: string;
    lat?: number;
    lng?: number;
  }) => string; // returns caseId
  updateEmergencyStatus: (caseId: string, newStatus: EmergencyStatus, actorName?: string, note?: string) => void;
  cancelEmergencyCase: (caseId: string, reason?: string) => void;

  // Notifications & Audit
  notifications: AppNotification[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  auditLogs: AuditLog[];
  addAuditLog: (action: string, details: string) => void;

  // Demo & Reset
  resetDemoData: () => void;
  isDemoWorkflowActive: boolean;
  demoCurrentStep: number;
  startEmergencyDemoWorkflow: () => void;
  stopEmergencyDemoWorkflow: () => void;

  // Modal controls
  isSosModalOpen: boolean;
  setIsSosModalOpen: (open: boolean) => void;
  isVoiceSosOpen: boolean;
  setIsVoiceSosOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial from localStorage if available
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('sehat_user');
    return saved ? JSON.parse(saved) : DEMO_USERS.villager;
  });

  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('sehat_lang');
    return (saved as Language) || 'en';
  });

  const [isOffline, setIsOfflineState] = useState<boolean>(() => {
    return typeof navigator !== 'undefined' ? !navigator.onLine : false;
  });

  const [offlineQueue, setOfflineQueue] = useState<any[]>(() => {
    const saved = localStorage.getItem('sehat_offline_queue');
    return saved ? JSON.parse(saved) : [];
  });

  const [activePage, setActivePage] = useState<string>('landing');
  const [pageParams, setPageParams] = useState<any>(null);

  const [patients, setPatients] = useState<PatientProfile[]>(() => {
    const saved = localStorage.getItem('sehat_patients');
    return saved ? JSON.parse(saved) : INITIAL_PATIENT_PROFILES;
  });

  const [vitals, setVitals] = useState<VitalsRecord[]>(() => {
    const saved = localStorage.getItem('sehat_vitals');
    return saved ? JSON.parse(saved) : INITIAL_VITALS;
  });

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('sehat_vehicles');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLES;
  });

  const [facilities, setFacilities] = useState<HealthFacility[]>(() => {
    const saved = localStorage.getItem('sehat_facilities');
    return saved ? JSON.parse(saved) : INITIAL_FACILITIES;
  });

  const [emergencyCases, setEmergencyCases] = useState<EmergencyCase[]>(() => {
    const saved = localStorage.getItem('sehat_emergencies');
    return saved ? JSON.parse(saved) : INITIAL_EMERGENCY_CASES;
  });

  const [healthVisits, setHealthVisits] = useState<HealthVisit[]>(() => {
    const saved = localStorage.getItem('sehat_visits');
    return saved ? JSON.parse(saved) : INITIAL_HEALTH_VISITS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('sehat_notifs');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('sehat_audit');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  // Demo Workflow State
  const [isDemoWorkflowActive, setIsDemoWorkflowActive] = useState<boolean>(false);
  const [demoCurrentStep, setDemoCurrentStep] = useState<number>(0);

  // Modals
  const [isSosModalOpen, setIsSosModalOpen] = useState<boolean>(false);
  const [isVoiceSosOpen, setIsVoiceSosOpen] = useState<boolean>(false);

  // Persist items
  useEffect(() => {
    localStorage.setItem('sehat_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('sehat_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('sehat_offline_queue', JSON.stringify(offlineQueue));
  }, [offlineQueue]);

  useEffect(() => {
    localStorage.setItem('sehat_patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('sehat_vitals', JSON.stringify(vitals));
  }, [vitals]);

  useEffect(() => {
    localStorage.setItem('sehat_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem('sehat_emergencies', JSON.stringify(emergencyCases));
  }, [emergencyCases]);

  useEffect(() => {
    localStorage.setItem('sehat_visits', JSON.stringify(healthVisits));
  }, [healthVisits]);

  useEffect(() => {
    localStorage.setItem('sehat_notifs', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sehat_audit', JSON.stringify(auditLogs));
  }, [auditLogs]);

  // Real browser online/offline listeners
  useEffect(() => {
    const handleOnline = () => {
      setIsOfflineState(false);
      // Process offline queue
      if (offlineQueue.length > 0) {
        addNotification({
          title: '🌐 Connectivity Restored',
          message: `Synchronized ${offlineQueue.length} queued emergency request(s) with responders.`,
          type: 'emergency',
          priority: 'high',
        });
        setOfflineQueue([]);
      }
    };
    const handleOffline = () => {
      setIsOfflineState(true);
      addNotification({
        title: '⚠️ Internet Offline',
        message: 'Running in offline mode. Direct telephone calls to 108 and contacts remain available.',
        type: 'admin',
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [offlineQueue]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const setIsOffline = (offline: boolean) => {
    setIsOfflineState(offline);
    if (!offline && offlineQueue.length > 0) {
      addNotification({
        title: '🌐 Online Mode Activated',
        message: `Synchronized ${offlineQueue.length} queued offline drafts.`,
        type: 'emergency',
      });
      setOfflineQueue([]);
    }
  };

  const switchRole = (role: UserRole) => {
    const targetUser = DEMO_USERS[role];
    if (targetUser) {
      setCurrentUser(targetUser);
      addAuditLog('ROLE_SWITCH', `Switched active role to ${targetUser.role} (${targetUser.name})`);
    }
  };

  const navigateTo = (page: string, params?: any) => {
    setActivePage(page);
    setPageParams(params || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addAuditLog = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      actor: currentUser.name,
      role: currentUser.role,
      action,
      details,
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const addNotification = (notif: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>) => {
    const newNotif: AppNotification = {
      id: `notif_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      isRead: false,
      ...notif,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const addVitalsRecord = (vital: Omit<VitalsRecord, 'id'>) => {
    const isAlert =
      vital.systolicBp > 140 ||
      vital.diastolicBp > 90 ||
      vital.bloodSugar > 180 ||
      vital.pulseRate > 100 ||
      vital.pulseRate < 55;

    let alertReason = '';
    if (vital.systolicBp > 140 || vital.diastolicBp > 90) {
      alertReason = 'Elevated Blood Pressure. Monitor closely.';
    }
    if (vital.bloodSugar > 180) {
      alertReason += (alertReason ? ' ' : '') + 'Elevated Blood Glucose Level.';
    }

    const newRecord: VitalsRecord = {
      id: `vit_${Date.now()}`,
      ...vital,
      isAlert,
      alertReason: isAlert ? alertReason : undefined,
    };

    setVitals(prev => [newRecord, ...prev]);
    addAuditLog('VITALS_RECORDED', `Logged BP: ${vital.systolicBp}/${vital.diastolicBp}, Sugar: ${vital.bloodSugar} for ${vital.patientName}`);

    if (isAlert) {
      addNotification({
        title: `⚠️ Vitals Alert: ${vital.patientName}`,
        message: alertReason,
        type: 'bp_alert',
        priority: 'high',
      });
    }
  };

  const toggleDriverAvailability = (vehicleId: string, availability: 'Available' | 'Busy' | 'Offline') => {
    setVehicles(prev =>
      prev.map(v => (v.id === vehicleId ? { ...v, availability } : v))
    );
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
      addAuditLog('DRIVER_STATUS_CHANGE', `${vehicle.driverName} status updated to ${availability}`);
    }
  };

  const registerVehicle = (veh: Omit<Vehicle, 'id'>) => {
    const newVehicle: Vehicle = {
      id: `veh_${Date.now()}`,
      ...veh,
    };
    setVehicles(prev => [newVehicle, ...prev]);
    addAuditLog('DRIVER_REGISTERED', `New driver ${veh.driverName} registered (${veh.vehicleType})`);
    addNotification({
      title: '🚗 New Community Vehicle Registered',
      message: `${veh.driverName} registered ${veh.vehicleType} (${veh.registrationNumber}).`,
      type: 'driver',
    });
  };

  const updateFacilityDistance = (facilityId: string, distanceKm: number) => {
    setFacilities(prev =>
      prev.map(f =>
        f.id === facilityId
          ? {
              ...f,
              distanceKm,
              approxTravelTimeMin: Math.max(1, Math.round(distanceKm * 1.5)),
            }
          : f
      )
    );
    addAuditLog('FACILITY_DISTANCE_UPDATED', `Facility ${facilityId} distance adjusted to ${distanceKm} km`);
  };

  const addHealthVisit = (visit: Omit<HealthVisit, 'id'>) => {
    const newVisit: HealthVisit = {
      id: `vis_${Date.now()}`,
      ...visit,
    };
    setHealthVisits(prev => [newVisit, ...prev]);
    addAuditLog('HEALTH_VISIT_SCHEDULED', `Visit for ${visit.patientName} on ${visit.visitDate}`);
  };

  const updateHealthVisitStatus = (visitId: string, status: 'Scheduled' | 'Completed' | 'Pending Follow-up') => {
    setHealthVisits(prev =>
      prev.map(v => (v.id === visitId ? { ...v, status } : v))
    );
  };

  // Find most recent active emergency case
  const activeEmergencyCase =
    emergencyCases.find(
      c => c.status !== 'Case completed' && c.status !== 'Cancelled'
    ) || null;

  const createEmergencyCase = (params: {
    patientName?: string;
    emergencyType: EmergencyType;
    isConscious: boolean;
    isBreathingNormally: boolean;
    notes?: string;
    locationAddress?: string;
    lat?: number;
    lng?: number;
  }): string => {
    const caseId = `CASE-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const patientName = params.patientName || currentUser.name;
    const triage = evaluateEmergencyTriage({
      emergencyType: params.emergencyType,
      isConscious: params.isConscious,
      isBreathingNormally: params.isBreathingNormally,
      age: currentUser.age || 67,
      notes: params.notes,
    });

    const nowIso = new Date().toISOString();

    const initialEvents = [
      {
        id: `ev_${Date.now()}_1`,
        caseId,
        status: 'SOS received' as EmergencyStatus,
        timestamp: nowIso,
        description: `Emergency reported: ${params.emergencyType}. AI Urgency: ${triage.priority}`,
        actor: currentUser.name,
      },
      {
        id: `ev_${Date.now()}_2`,
        caseId,
        status: 'Responders notified' as EmergencyStatus,
        timestamp: new Date(Date.now() + 2000).toISOString(),
        description: 'ASHA worker Lakshmi Bai & nearby emergency auto/car drivers alerted.',
        actor: 'SEHAT-LINK Dispatch',
      },
    ];

    const newCase: EmergencyCase = {
      id: caseId,
      patientId: currentUser.id,
      patientName,
      patientAge: currentUser.age || 67,
      patientPhone: currentUser.phone,
      village: currentUser.village,
      location: {
        lat: params.lat || 12.5204,
        lng: params.lng || 77.2058,
        address: params.locationAddress || 'Door 42, Near Banyan Temple, Demo Village',
      },
      emergencyType: params.emergencyType,
      isConscious: params.isConscious,
      isBreathingNormally: params.isBreathingNormally,
      notes: params.notes || '',
      priority: triage.priority,
      priorityReason: triage.reason,
      status: 'Responders notified',
      createdAt: nowIso,
      updatedAt: nowIso,
      assignedDriverId: 'user_ramesh_03',
      assignedDriverName: 'Ramesh Gowda',
      assignedDriverPhone: '+91 98450 67890',
      vehicleType: 'Auto-Rickshaw',
      vehicleRegNo: 'KA-05-EA-8842',
      assignedHospitalId: 'fac_01',
      assignedHospitalName: 'Dayananda Sagar Hospital',
      etaMinutes: 6,
      isSimulated108Requested: true,
      events: initialEvents,
    };

    if (isOffline) {
      setOfflineQueue(prev => [...prev, newCase]);
      addNotification({
        title: '⚠️ Emergency Draft Saved Locally',
        message: 'You are OFFLINE. Call 108 immediately. Alert will sync as soon as network connects.',
        type: 'emergency',
        priority: 'high',
      });
    }

    setEmergencyCases(prev => [newCase, ...prev]);
    addAuditLog('EMERGENCY_SOS_CREATED', `Case ${caseId} created (${params.emergencyType}). Priority: ${triage.priority}`);
    addNotification({
      title: `🚨 CRITICAL SOS: ${patientName}`,
      message: `${params.emergencyType}. Priority ${triage.priority}. Drivers and ASHA alerted.`,
      type: 'emergency',
      relatedCaseId: caseId,
      priority: 'high',
    });

    return caseId;
  };

  const updateEmergencyStatus = (
    caseId: string,
    newStatus: EmergencyStatus,
    actorName?: string,
    note?: string
  ) => {
    const actor = actorName || currentUser.name;
    const nowIso = new Date().toISOString();

    setEmergencyCases(prev =>
      prev.map(c => {
        if (c.id === caseId) {
          const newEvent = {
            id: `ev_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
            caseId,
            status: newStatus,
            timestamp: nowIso,
            description: note || `Status transitioned to "${newStatus}" by ${actor}`,
            actor,
          };
          return {
            ...c,
            status: newStatus,
            updatedAt: nowIso,
            events: [...c.events, newEvent],
          };
        }
        return c;
      })
    );

    addAuditLog('EMERGENCY_STATUS_UPDATED', `Case ${caseId} updated to ${newStatus} by ${actor}`);
    addNotification({
      title: `Emergency Update: ${caseId}`,
      message: `Status is now: ${newStatus}`,
      type: 'emergency',
      relatedCaseId: caseId,
    });
  };

  const cancelEmergencyCase = (caseId: string, reason?: string) => {
    updateEmergencyStatus(caseId, 'Cancelled', currentUser.name, reason || 'Emergency cancelled by user/caregiver.');
  };

  // Full 13-stage automated demo workflow
  const startEmergencyDemoWorkflow = () => {
    setIsDemoWorkflowActive(true);
    setDemoCurrentStep(1);

    // We navigate to tracking page to watch it unfold live
    navigateTo('tracking');
  };

  const stopEmergencyDemoWorkflow = () => {
    setIsDemoWorkflowActive(false);
    setDemoCurrentStep(0);
  };

  const resetDemoData = () => {
    localStorage.removeItem('sehat_patients');
    localStorage.removeItem('sehat_vitals');
    localStorage.removeItem('sehat_vehicles');
    localStorage.removeItem('sehat_emergencies');
    localStorage.removeItem('sehat_visits');
    localStorage.removeItem('sehat_notifs');
    localStorage.removeItem('sehat_audit');
    localStorage.removeItem('sehat_offline_queue');

    setPatients(INITIAL_PATIENT_PROFILES);
    setVitals(INITIAL_VITALS);
    setVehicles(INITIAL_VEHICLES);
    setEmergencyCases(INITIAL_EMERGENCY_CASES);
    setFacilities(INITIAL_FACILITIES);
    setHealthVisits(INITIAL_HEALTH_VISITS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setOfflineQueue([]);
    setCurrentUser(DEMO_USERS.villager);
    setIsDemoWorkflowActive(false);
    setDemoCurrentStep(0);
    alert('Demo data restored to initial state.');
  };

  const t = getTranslation(language);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        switchRole,
        language,
        setLanguage,
        t,
        isOffline,
        setIsOffline,
        offlineQueue,
        activePage,
        navigateTo,
        pageParams,
        patients,
        vitals,
        addVitalsRecord,
        vehicles,
        toggleDriverAvailability,
        registerVehicle,
        facilities,
        updateFacilityDistance,
        healthVisits,
        addHealthVisit,
        updateHealthVisitStatus,
        emergencyCases,
        activeEmergencyCase,
        createEmergencyCase,
        updateEmergencyStatus,
        cancelEmergencyCase,
        notifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        auditLogs,
        addAuditLog,
        resetDemoData,
        isDemoWorkflowActive,
        demoCurrentStep,
        startEmergencyDemoWorkflow,
        stopEmergencyDemoWorkflow,
        isSosModalOpen,
        setIsSosModalOpen,
        isVoiceSosOpen,
        setIsVoiceSosOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
