# 🏥 SEHAT-LINK: Rural Emergency Healthcare Connectivity Platform

> **"Connected Villages. Faster Care. Safer Lives."**

SEHAT-LINK is a comprehensive, production-style rural emergency healthcare connectivity web platform designed specifically for village hoblis where tertiary hospitals are distant, public transport is unavailable at night, and every minute in the "Golden Hour" determines survival.

---

## 📌 1. Executive Summary & Field Survey Context

In remote villages of rural Karnataka, advanced emergency care requires traveling **15–16 km** along arterial highways to tertiary facilities such as **Dayananda Sagar Hospital & Medical College**. Our empirical ground survey identified critical survival bottlenecks:

- **No On-Site Trauma or Resuscitation Unit:** Village health sub-centres can handle basic first aid, but acute myocardial infarction (heart attack), stroke, severe respiratory distress, or obstetric emergencies require tertiary intervention.
- **Ambulance Arrival Latency (15–30 Mins):** Centralized state 108 ambulances take between 15 to 30 minutes to navigate rural interior roads.
- **Nighttime Transit Void:** Auto-rickshaws and rural buses stop operating after 8:30 PM. Families without private four-wheelers are stranded during late-night emergencies.
- **Chronic Comorbidity Vulnerability:** Elderly villagers suffering from Stage 2 Hypertension and Diabetes require regular blood pressure and glycemic tracking before acute decompensation occurs.
- **Digital & Linguistic Accessibility:** Elderly rural residents face smartphone complexity and English language barriers.

### The SEHAT-LINK Intervention:
SEHAT-LINK synchronizes **Villagers, ASHA Field Nurses, Community Transport Drivers, Hospitals, and District Administrators** into an interconnected, offline-resilient healthcare grid.

---

## 🛠️ 2. Technology Stack

- **Framework:** React 19 + TypeScript (strict typing)
- **Bundler:** Vite
- **Styling & Design System:** Tailwind CSS with custom healthcare palette (Soft Teal `#0d9488`, Emerald Green `#059669`, Navy Blue `#0f172a`, and High-Contrast Red reserved strictly for emergencies)
- **Icons:** Lucide Icons (`lucide-react`)
- **Data Visualization:** Recharts (BP curves, glycemic distributions, monthly emergency influx)
- **Digital Health Card:** `qrcode.react` (ABHA-compliant QR generator and encoder)
- **Voice SOS Engine:** Web Speech API (`webkitSpeechRecognition` + `SpeechRecognition`) with native **Kannada (`kn-IN`)** and English support
- **Spatial GIS Grid:** Interactive Resource & Transit Gap Map with manual distance editor
- **Offline Resilience:** PWA Manifest, Service Worker (`sw.js`), and local storage emergency draft queue
- **State Management:** Reactive context store (`AppContext.tsx`) with instant local persistence and zero external API key requirements

---

## 🧭 3. Platform Architecture & 20 Navigable Pages

SEHAT-LINK is a complete, working multi-page application:

| # | Page / Module | Stakeholder | Key Capabilities |
|---|---|---|---|
| 1 | **Landing Page** | Public | Problem statement, 4-phase protocol, impact stats, live demo triggers |
| 2 | **Role Authentication & Login** | All | Phone + OTP verification simulation, 1-click test persona switcher |
| 3 | **Villager Dashboard** | Villager / Patient | Large high-contrast RED SOS button, vitals summary, nearby facilities |
| 4 | **One-Tap Emergency SOS Flow** | Villager / Caregiver | Confirmation dialog, GPS acquisition, 7 emergency types, triage questions |
| 5 | **Emergency Live Tracking** | Villager / Caregiver | 9-step synchronized lifecycle stepper, driver card, hospital notice, map |
| 6 | **Digital Health Profile** | Patient / Clinician | ABHA schema, allergies, chronic history, medications, consent toggles |
| 7 | **Smart Health ID & QR Card** | Patient / Kiosk | Printable digital health card, QR code generator, protected scan preview |
| 8 | **Clinical Health Records** | Patient / Clinician | Prescriptions, lab reports, discharge summaries, document upload simulator |
| 9 | **BP & Diabetes Chronic Care** | Patient / ASHA | Systolic/Diastolic trends, glucose logs, alert threshold notices, charts |
| 10 | **Community Transport Network** | Community / Drivers | Auto-rickshaws, cars, vans, 108 demo units, night emergency filter toggle |
| 11 | **Driver Portal** | Registered Drivers | Availability toggles, night shift switch, dispatch alerts, 4 transit steps |
| 12 | **ASHA Worker Portal** | Field Nurses | Villager registry, risk categorization, vitals recording form, visit logs |
| 13 | **Hospital Pre-Arrival Portal** | Hospital ER Desk | Pre-arrival alerts, patient telemetry, trauma bay preparation, discharge |
| 14 | **Admin Analytics Dashboard** | District Govt | Monthly cases, emergency types pie chart, age demographics, audit log |
| 15 | **Village Healthcare Gap Map** | GIS Coordinators | Transit corridor mapping, facility distances, editable matrix |
| 16 | **Village Emergency Point Kiosk** | Rural Citizens | High-contrast touch layout, Kannada first, voice SOS, physical preview |
| 17 | **Notification Centre** | All Users | Filterable feeds: Emergency, Driver, Health, Hospital, Admin notices |
| 18 | **Healthcare Reports** | District Officers | Printable assessment reports with official letterhead, CSV data export |
| 19 | **Settings & Connectivity** | All Users | Kannada/English toggle, offline mode simulator, demo data factory reset |
| 20 | **About SEHAT-LINK** | Public / Evaluators | Field survey findings, ethical notices, LoRaWAN and CAD roadmap |

---

## 🚀 4. Guided 13-Stage Emergency Workflow Demo

Judges and evaluators can click the **"Run Emergency Demo"** button on the navbar or banner at any time. This triggers an automated 13-stage guided simulation walkthrough:

1. **Villager Reports Emergency:** Jayamma (Age 67) triggers SOS for acute breathing difficulty.
2. **Case Creation:** System generates immutable reference `#CASE-2026-9081`.
3. **GPS Pinpointed:** Lat: 12.5204, Lng: 77.2058 located near Banyan Temple Cross.
4. **AI Triage Prioritization:** Rules engine assigns **RED (Critical)** due to respiratory distress + geriatric HTN.
5. **ASHA Nurse Alerted:** Lakshmi Bai receives high-priority audio-visual broadcast.
6. **Community Drivers Notified:** Broadcast transmitted to nearest registered drivers.
7. **Driver Acceptance:** Ramesh Gowda accepts the ride in his auto-rickshaw (KA-05-EA-8842).
8. **Live Telemetry Updates:** Patient tracking screen updates with driver ETA (4 mins).
9. **Hospital Pre-Arrival Alert:** Dayananda Sagar Hospital receives incoming clinical telemetry.
10. **Hospital Acknowledges:** Trauma bay #02 placed on standby with oxygen resuscitation.
11. **Patient Picked Up:** Driver secures patient and begins transit along the 15.6 km corridor.
12. **Hospital Arrival:** Patient delivered to emergency bay in 17 minutes (vs 45 min baseline).
13. **Case Completed & Analytics Updated:** Case stabilized and closed; admin metrics refreshed.

---

## 👥 5. Verified Demo Personas

| Role | Name | Details | Phone |
|---|---|---|---|
| **Villager / Patient** | Jayamma | Age 67 • Stage 2 Hypertension, Type 2 Diabetes | `+91 98451 22341` |
| **ASHA Worker** | Lakshmi Bai | Field Healthcare Nurse • Channapatna Sub-Centre | `+91 94480 12345` |
| **Emergency Driver** | Ramesh Gowda | Auto-Rickshaw `KA-05-EA-8842` • Night Shift: Active | `+91 98450 67890` |
| **Hospital ER Desk** | Dayananda Sagar Hospital | Tertiary Emergency & Trauma Care Unit | `080-28437000` |
| **Administrator** | Dr. Anand Kumar | District Health & Family Welfare Officer | `+91 94490 54321` |

---

## 💻 6. Quick Start & Setup Instructions

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm or yarn

### Installation
```bash
# Clone or navigate to the project directory
cd "DT Project"

# Install dependencies
npm install

# Start development server
npm run dev
```

Open your browser at `http://localhost:5173` to test the application immediately.

### Production Build
```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## ⚖️ 7. Clinical & Regulatory Notice

> **IMPORTANT DISCLAIMER:**
> SEHAT-LINK is a prototype designed for emergency healthcare coordination, volunteer transport mobilization, and community triage. It **does not** replace professional medical advice, clinician diagnosis, treatment, or state emergency services (108). All external ambulance dispatches shown in demo mode are simulated to ensure responsible evaluation without triggering unauthorized emergency calls.
  