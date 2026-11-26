export type UserRole = 'villager' | 'asha' | 'driver' | 'hospital' | 'admin';

export type Language = 'en' | 'kn';

export type EmergencyPriority = 'RED' | 'ORANGE' | 'YELLOW' | 'GREEN';

export type EmergencyStatus =
  | 'SOS received'
  | 'Responders notified'
  | 'Driver accepting request'
  | 'Transport arranged'
  | 'Ambulance requested'
  | 'Patient picked up'
  | 'Hospital notified'
  | 'Patient arrived'
  | 'Case completed'
  | 'Cancelled';

export type EmergencyType =
  | 'Heart-related emergency'
  | 'Breathing difficulty'
  | 'Accident / injury'
  | 'Pregnancy emergency'
  | 'Stroke symptoms'
  | 'Fever / serious illness'
  | 'Other';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  village: string;
  age?: number;
  gender?: 'Male' | 'Female' | 'Other';
  avatar?: string;
  isVolunteer?: boolean;
}

export interface PatientProfile {
  id: string;
  userId: string;
  name: string;
  age: number;
  gender: string;
  village: string;
  bloodGroup: string;
  phone: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  allergies: string[];
  chronicConditions: string[];
  medications: string[];
  assignedAshaWorker: string;
  assignedDoctor: string;
  bpHistoryStatus: 'Normal' | 'Elevated' | 'Stage 1' | 'Stage 2' | 'Critical';
  sugarHistoryStatus: 'Normal' | 'Pre-diabetic' | 'Diabetic' | 'High';
  lastCheckupDate: string;
  consentEmergencySharing: boolean;
  notes: string;
}

export interface VitalsRecord {
  id: string;
  patientId: string;
  patientName: string;
  systolicBp: number;
  diastolicBp: number;
  bloodSugar: number; // mg/dL
  sugarType: 'Fasting' | 'Post-Prandial' | 'Random';
  pulseRate: number;
  measurementDate: string;
  measurementTime: string;
  recordedBy: string; // e.g., 'Lakshmi (ASHA)' or 'Self'
  notes?: string;
  isAlert?: boolean;
  alertReason?: string;
}

export interface EmergencyCase {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientPhone: string;
  village: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  emergencyType: EmergencyType;
  isConscious: boolean;
  isBreathingNormally: boolean;
  notes?: string;
  priority: EmergencyPriority;
  priorityReason: string;
  status: EmergencyStatus;
  createdAt: string;
  updatedAt: string;
  assignedDriverId?: string;
  assignedDriverName?: string;
  assignedDriverPhone?: string;
  vehicleType?: string;
  vehicleRegNo?: string;
  assignedHospitalId?: string;
  assignedHospitalName?: string;
  etaMinutes?: number;
  isSimulated108Requested?: boolean;
  events: EmergencyEvent[];
}

export interface EmergencyEvent {
  id: string;
  caseId: string;
  status: EmergencyStatus;
  timestamp: string;
  description: string;
  actor: string;
}

export interface Vehicle {
  id: string;
  driverId: string;
  driverName: string;
  phone: string;
  vehicleType: 'Auto-Rickshaw' | 'Car' | 'Motorcycle' | 'Ambulance' | 'Community Van';
  registrationNumber: string;
  capacity: number;
  availability: 'Available' | 'Busy' | 'Offline';
  nightAvailability: boolean;
  isEmergencyVolunteer: boolean;
  currentVillage: string;
  distanceKm: number;
  etaMinutes: number;
  rating: number;
}

export interface HealthVisit {
  id: string;
  patientId: string;
  patientName: string;
  ashaWorkerId: string;
  ashaWorkerName: string;
  visitDate: string;
  purpose: string;
  findings: string;
  status: 'Scheduled' | 'Completed' | 'Pending Follow-up';
  nextFollowUpDate?: string;
}

export interface HealthFacility {
  id: string;
  name: string;
  type: 'Tertiary Hospital' | 'Community Health Centre' | 'Primary Health Centre' | 'Sub-Centre' | 'Pharmacy';
  location: string;
  distanceKm: number;
  approxTravelTimeMin: number;
  phone: string;
  emergencyBedsAvailable: number;
  hasIcu: boolean;
  hasAmbulance: boolean;
  is24x7: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'emergency' | 'driver' | 'health_check' | 'bp_alert' | 'hospital' | 'admin';
  timestamp: string;
  isRead: boolean;
  relatedCaseId?: string;
  priority?: 'high' | 'normal';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  details: string;
  ipAddress?: string;
}
