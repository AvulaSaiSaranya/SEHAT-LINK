import type { EmergencyPriority, EmergencyType } from '../types';

export interface TriageResult {
  priority: EmergencyPriority;
  priorityLabel: string;
  colorClass: string;
  bgLightClass: string;
  borderClass: string;
  reason: string;
  recommendedAction: string;
  disclaimer: string;
}

export function evaluateEmergencyTriage(params: {
  emergencyType: EmergencyType;
  isConscious: boolean;
  isBreathingNormally: boolean;
  age?: number;
  notes?: string;
}): TriageResult {
  const { emergencyType, isConscious, isBreathingNormally, age = 50, notes = '' } = params;
  const lowerNotes = notes.toLowerCase();

  const disclaimer =
    'This is an emergency prioritization aid, not a medical diagnosis. When in doubt, contact emergency services immediately.';

  // Critical RED criteria
  if (!isConscious) {
    return {
      priority: 'RED',
      priorityLabel: 'Critical - Immediate Emergency Response',
      colorClass: 'text-red-700',
      bgLightClass: 'bg-red-50',
      borderClass: 'border-red-500',
      reason: 'Patient is unresponsive/unconscious. Severe risk to airway and brain oxygenation.',
      recommendedAction: 'Immediate 108 Ambulance dispatch. Keep airway open. Alert nearest ASHA worker and local driver simultaneously.',
      disclaimer,
    };
  }

  if (!isBreathingNormally) {
    return {
      priority: 'RED',
      priorityLabel: 'Critical - Acute Respiratory Distress',
      colorClass: 'text-red-700',
      bgLightClass: 'bg-red-50',
      borderClass: 'border-red-500',
      reason: 'Abnormal or labored breathing detected. Risk of imminent hypoxia.',
      recommendedAction: 'Keep patient in semi-upright seated position. Dispatch priority transport to Dayananda Sagar Emergency with oxygen availability.',
      disclaimer,
    };
  }

  if (emergencyType === 'Heart-related emergency' || emergencyType === 'Stroke symptoms') {
    return {
      priority: 'RED',
      priorityLabel: 'Critical - Time Sensitive Vascular/Cardiac Event',
      colorClass: 'text-red-700',
      bgLightClass: 'bg-red-50',
      borderClass: 'border-red-500',
      reason:
        emergencyType === 'Heart-related emergency'
          ? 'Suspected Acute Coronary Syndrome. Time-to-treatment is vital.'
          : 'Suspected Acute Stroke. Golden hour intervention required.',
      recommendedAction: 'Notify Tertiary Hospital ED Pre-Arrival. Request fastest community vehicle or 108. Avoid exertion.',
      disclaimer,
    };
  }

  // High Urgency ORANGE criteria
  if (emergencyType === 'Pregnancy emergency') {
    return {
      priority: 'ORANGE',
      priorityLabel: 'High Urgency - Obstetric Care Required',
      colorClass: 'text-amber-700',
      bgLightClass: 'bg-amber-50',
      borderClass: 'border-amber-500',
      reason: 'Labour or maternal complication in rural setting without on-site delivery centre.',
      recommendedAction: 'Alert ASHA worker Lakshmi for maternal escort. Mobilize local four-wheeler transport to Taluk/District hospital.',
      disclaimer,
    };
  }

  if (emergencyType === 'Accident / injury') {
    const isSevere = lowerNotes.includes('bleeding') || lowerNotes.includes('fracture') || lowerNotes.includes('head');
    if (isSevere) {
      return {
        priority: 'ORANGE',
        priorityLabel: 'High Urgency - Trauma / Haemorrhage',
        colorClass: 'text-amber-700',
        bgLightClass: 'bg-amber-50',
        borderClass: 'border-amber-500',
        reason: 'Physical injury with potential bleeding or skeletal trauma.',
        recommendedAction: 'Apply direct pressure to active bleeding with clean cloth. Arrange direct transport.',
        disclaimer,
      };
    }
  }

  if (age >= 65 && (emergencyType === 'Fever / serious illness' || lowerNotes.includes('bp') || lowerNotes.includes('sugar'))) {
    return {
      priority: 'ORANGE',
      priorityLabel: 'High Urgency - Vulnerable Geriatric Case',
      colorClass: 'text-amber-700',
      bgLightClass: 'bg-amber-50',
      borderClass: 'border-amber-500',
      reason: 'Elderly patient with acute illness or chronic comorbidity decompensation.',
      recommendedAction: 'ASHA worker immediate home visit. Check vitals and prepare backup vehicle.',
      disclaimer,
    };
  }

  // Moderate Urgency YELLOW criteria
  if (emergencyType === 'Fever / serious illness' || emergencyType === 'Accident / injury') {
    return {
      priority: 'YELLOW',
      priorityLabel: 'Urgent Assessment Needed',
      colorClass: 'text-yellow-800',
      bgLightClass: 'bg-yellow-50',
      borderClass: 'border-yellow-500',
      reason: 'Significant medical symptoms requiring clinician assessment within 1 to 2 hours.',
      recommendedAction: 'Connect with Primary Health Centre (PHC) medical officer. Arrange community auto transport.',
      disclaimer,
    };
  }

  // GREEN criteria
  return {
    priority: 'GREEN',
    priorityLabel: 'Lower Urgency - Routine / Observation',
    colorClass: 'text-emerald-700',
    bgLightClass: 'bg-emerald-50',
    borderClass: 'border-emerald-500',
    reason: 'Patient is conscious, breathing normally with stable presentation.',
    recommendedAction: 'ASHA worker guidance or tele-consultation before traveling.',
    disclaimer,
  };
}
