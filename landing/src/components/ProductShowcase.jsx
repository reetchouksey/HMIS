import React, { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  FileCheck2,
  Lock,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  User,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import './ProductShowcase.css';

const ALL_ROLES = [
  'Super Admin',
  'Doctor',
  'Nurse',
  'Pharmacist',
  'Lab Tech',
  'Radiologist',
  'Billing',
  'Reception',
  'Ops',
  'Housekeeping (EVS)',
  'Medical Records',
  'Auditor',
  'TPA Desk',
  'Infection Control',
  'Config Author',
  'Dean',
  'Student',
  'Grants PI',
  'Marketplace',
  'Partner',
  'Privacy (DPO)',
  'Hospital Admin',
  'Cashier',
  'HR Manager',
  'Procurement',
  'Fleet Manager',
  'Quality Manager',
  'Blood Bank',
  'Pathologist',
];

const ALL_DEPTS = [
  'Cardiology · Doctor',
  'Cardiology · Nurse',
  'Nephrology · Doctor',
  'Nephrology · Nurse',
  'Oncology · Doctor',
  'Oncology · Nurse',
  'Pediatrics · Doctor',
  'Pediatrics · Nurse',
  'Orthopaedics · Doctor',
  'Orthopaedics · Nurse',
  'Gen. Medicine · Doctor',
  'Gen. Medicine · Nurse',
];

const ALL_SUPPORT = [
  'Dietitian',
  'Kitchen / Food Service',
  'CSSD Technician',
  'Biomedical Engineer',
  'Laundry / Linen',
  'Biomedical Waste Officer',
  'Radiographer',
  'Phlebotomist',
  'Ambulance Driver / Paramedic',
  'Referral Coordinator',
  'Mortuary Officer',
  'Feedback & Grievance',
];

export function ProductShowcase({ view: controlledView, onChangeView }) {
  const [internalView, setInternalView] = useState('console'); // 'console' | 'auth'
  const [tableFilter, setTableFilter] = useState('opd'); // 'opd' | 'tpa'
  const view = controlledView || internalView;
  const setView = onChangeView || setInternalView;

  return (
    <div className="showcase" aria-label="HMIS Console interface preview">
      <div className="showcase__chrome">
        <div className="showcase__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="showcase__url">hmis-console · /opd-ward-overview</span>
        <div className="showcase__tabs" role="tablist" aria-label="Console preview mode">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'console'}
            className={`showcase__tab ${view === 'console' ? 'is-active' : ''}`}
            onClick={() => setView('console')}
          >
            Console View
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'auth'}
            className={`showcase__tab ${view === 'auth' ? 'is-active' : ''}`}
            onClick={() => setView('auth')}
          >
            Role Sign-In
          </button>
        </div>
      </div>

      {view === 'console' ? (
        <div key="console" className="showcase__workspace showcase__view-animate">
          {/* Left Navigation Sidebar matching MP Police & HMIS Console layout */}
          <aside className="showcase__sidebar" aria-hidden="true">
            <div className="showcase__sidebar-head">
              <BrandMark size={24} />
              <div>
                <div className="showcase__sb-title">HMIS</div>
                <div className="showcase__sb-sub">Gen. Medicine · Doctor</div>
              </div>
            </div>

            <div className="showcase__sidebar-label">NAVIGATION</div>
            <div className="showcase__nav-list">
              <div className="showcase__nav-item is-active">
                <Activity size={13} />
                <span>Dashboard</span>
                <span className="showcase__nav-badge">01</span>
              </div>
              <div className="showcase__nav-item">
                <Stethoscope size={13} />
                <span>OPD &amp; Rounds</span>
              </div>
              <div className="showcase__nav-item">
                <FileCheck2 size={13} />
                <span>IPD / ICU Beds</span>
              </div>
              <div className="showcase__nav-item">
                <ShieldCheck size={13} />
                <span>ABHA Consent</span>
              </div>
            </div>

            <div className="showcase__sb-footer">
              <span className="showcase__status-dot" />
              <span>Ready to serve patients</span>
            </div>
          </aside>

          {/* Main Dashboard Canvas matching MP Police reference architecture */}
          <div className="showcase__main">
            {/* Topbar with search, breadcrumb & profile */}
            <div className="showcase__topbar">
              <div className="showcase__search-mock">
                <Search size={13} className="showcase__search-icon" />
                <span>Search encounters, ABHA ID, lab requisitions...</span>
              </div>
              <div className="showcase__top-right">
                <div className="showcase__badge-group">
                  <span className="showcase__live-pulse" aria-hidden="true" />
                  <span className="showcase__badge">ABDM · ABHA Verified</span>
                </div>
                <Settings size={15} className="showcase__top-icon" />
                <div className="showcase__user-avatar" title="Dr. Rahul · Attending Physician">
                  <User size={12} />
                  <span>Dr. Rahul</span>
                </div>
              </div>
            </div>

            {/* Upper Split: Status KPI Cards (Left) + Monthly Trend Line Graph (Right) */}
            <div className="showcase__stats-row">
              {/* Left KPI Block with Pastel Action Cards matching Image 1 */}
              <div className="showcase__status-card">
                <div className="showcase__sc-head">
                  <div className="showcase__sc-title">Status</div>
                  <div className="showcase__sc-sub">Clinical ward &amp; patient activity.</div>
                </div>
                <div className="showcase__kpi-grid">
                  <div className="showcase__kpi-box showcase__kpi-box--sand">
                    <div className="showcase__kpi-top">
                      <span>Active Consults</span>
                      <ArrowUpRight size={13} className="showcase__kpi-arrow" />
                    </div>
                    <div className="showcase__kpi-num">14 In Session</div>
                  </div>
                  <div className="showcase__kpi-box showcase__kpi-box--sage">
                    <div className="showcase__kpi-top">
                      <span>Ward Bed Census</span>
                      <ArrowUpRight size={13} className="showcase__kpi-arrow" />
                    </div>
                    <div className="showcase__kpi-num">88% (42/48 Occupied)</div>
                  </div>
                </div>
              </div>

              {/* Right Chart Card: Monthly Status Spline Line Chart matching Image 1 */}
              <div className="showcase__chart-card">
                <div className="showcase__chart-head">
                  <span className="showcase__chart-title">Monthly Status</span>
                  <span className="showcase__chart-legend">
                    <span className="showcase__legend-dot showcase__legend-dot--blue" /> Inpatient
                    <span className="showcase__legend-dot showcase__legend-dot--cyan" /> Ambulatory
                  </span>
                </div>

                <div className="showcase__chart-body">
                  <div className="showcase__chart-scale">
                    <span>260k</span>
                    <span>208k</span>
                    <span>156k</span>
                    <span>104k</span>
                    <span>52k</span>
                  </div>
                  <div className="showcase__svg-wrap">
                    <svg
                      viewBox="0 0 460 110"
                      className="showcase__svg-chart"
                      preserveAspectRatio="none"
                      aria-label="Monthly clinical admissions trend line chart"
                    >
                      <defs>
                        <linearGradient id="chartGlowBlue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0284c7" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
                        </linearGradient>
                        <linearGradient id="chartGlowCyan" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.24" />
                          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Subtle horizontal grid guide lines */}
                      <line x1="0" y1="20" x2="460" y2="20" stroke="currentColor" strokeOpacity="0.07" strokeDasharray="3 3" />
                      <line x1="0" y1="50" x2="460" y2="50" stroke="currentColor" strokeOpacity="0.07" strokeDasharray="3 3" />
                      <line x1="0" y1="80" x2="460" y2="80" stroke="currentColor" strokeOpacity="0.07" strokeDasharray="3 3" />

                      {/* Curve 1: Blue Series (Inpatient Admissions) */}
                      <path
                        d="M 10 95 C 45 90, 75 80, 115 82 C 155 84, 185 70, 225 74 C 265 78, 295 55, 335 48 C 375 42, 405 28, 445 16 L 445 105 L 10 105 Z"
                        fill="url(#chartGlowBlue)"
                      />
                      <path
                        d="M 10 95 C 45 90, 75 80, 115 82 C 155 84, 185 70, 225 74 C 265 78, 295 55, 335 48 C 375 42, 405 28, 445 16"
                        fill="none"
                        stroke="#0284c7"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />

                      {/* Curve 2: Cyan Series (Ambulatory OPD) */}
                      <path
                        d="M 10 98 C 45 92, 75 85, 115 84 C 155 83, 185 86, 225 80 C 265 74, 295 68, 335 67 C 375 66, 405 52, 445 36 L 445 105 L 10 105 Z"
                        fill="url(#chartGlowCyan)"
                      />
                      <path
                        d="M 10 98 C 45 92, 75 85, 115 84 C 155 83, 185 86, 225 80 C 265 74, 295 68, 335 67 C 375 66, 405 52, 445 36"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />

                      {/* Highlighted Current Milestone Dot */}
                      <circle cx="445" cy="16" r="3.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
                    </svg>
                  </div>
                </div>

                <div className="showcase__chart-months">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                  <span>Aug</span>
                  <span>Sep</span>
                  <span>Oct</span>
                  <span>Nov</span>
                  <span>Dec</span>
                </div>
              </div>
            </div>

            {/* Lower Section: Search & Clinical Queue Register matching Image 1's search card */}
            <div className="showcase__queue-card">
              <div className="showcase__queue-tabs">
                <button
                  type="button"
                  className={`showcase__radio-btn ${tableFilter === 'opd' ? 'is-active' : ''}`}
                  onClick={() => setTableFilter('opd')}
                >
                  <span className="showcase__radio-dot" />
                  <span>Search OPD &amp; Bed Register</span>
                </button>
                <button
                  type="button"
                  className={`showcase__radio-btn ${tableFilter === 'tpa' ? 'is-active' : ''}`}
                  onClick={() => setTableFilter('tpa')}
                >
                  <span className="showcase__radio-dot" />
                  <span>Search TPA &amp; Claims Queue</span>
                </button>
              </div>

              <div className="showcase__table" role="region" aria-label="Clinical register queue">
                <div className="showcase__row showcase__row--head">
                  <span>Encounter / Unit</span>
                  <span>Departmental Action &amp; Scope</span>
                  <span>Interoperability Status</span>
                </div>
                {tableFilter === 'opd' ? (
                  <>
                    <div className="showcase__row">
                      <span className="showcase__mono">OPD-408 · Card</span>
                      <span>Troponin-I Stat · Dr. Rao signed E-Prescription</span>
                      <span className="showcase__pill showcase__pill--blue">Rx + Lab Synced (Real-Time)</span>
                    </div>
                    <div className="showcase__row">
                      <span className="showcase__mono">ICU-04 · Cardio</span>
                      <span>Post-Op Critical Care · Continuous Vitals Telemetry</span>
                      <span className="showcase__pill showcase__pill--ok">ABDM Consent Active</span>
                    </div>
                    <div className="showcase__row">
                      <span className="showcase__mono">IPD-112 · Nephro</span>
                      <span>Dialysis Protocol Complete · Ward Consumables Logged</span>
                      <span className="showcase__pill">TPA Packet Ready</span>
                    </div>
                    <div className="showcase__row">
                      <span className="showcase__mono">ED-01 · Trauma</span>
                      <span>Triage Priority 1 · Blood Bank Cross-Match Issued</span>
                      <span className="showcase__pill showcase__pill--blue">Direct LIS Interfaced</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="showcase__row">
                      <span className="showcase__mono">TPA-882 · Star</span>
                      <span>Pre-Auth Package Submitted · Cashless Hospitalization</span>
                      <span className="showcase__pill showcase__pill--ok">Pre-Auth Approved</span>
                    </div>
                    <div className="showcase__row">
                      <span className="showcase__mono">CLAIM-419 · HDFC</span>
                      <span>Final Discharge Summary Signed by Lead Clinician</span>
                      <span className="showcase__pill showcase__pill--blue">Direct NHCX Gateway</span>
                    </div>
                    <div className="showcase__row">
                      <span className="showcase__mono">AUDIT-104 · DPO</span>
                      <span>Patient Consent Revocation Audit · Zero-Knowledge Log</span>
                      <span className="showcase__pill showcase__pill--ok">Consent Verified</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Cryptographic Audit Chain Footer */}
            <div className="showcase__audit-bar">
              <div className="showcase__audit-left">
                <span className="showcase__audit-label">Security Event Chain</span>
                <span className="showcase__mono">sha256:9f4c…e81a · Signed by Attending Physician</span>
              </div>
              <span className="showcase__audit-status">Immutable Ledger</span>
            </div>
          </div>
        </div>
      ) : (
        /* Role Sign-In Split View matching Image 4 (localhost:3002/login) */
        <div key="auth" className="showcase__auth-split showcase__view-animate">
          {/* Left Side: Blueprint Grid + HEOS/HMIS Brand Value Prop matching Image 4 */}
          <div className="showcase__auth-left bg-grid">
            <div>
              <div className="showcase__sidebar-head">
                <BrandMark size={28} />
                <div>
                  <div className="showcase__sb-title">HMIS</div>
                  <div className="showcase__sb-sub">Hospital Management Information System</div>
                </div>
              </div>

              <div className="showcase__auth-hero">
                <div className="showcase__auth-h">
                  The unified operating system for modern healthcare.
                </div>
                <div className="showcase__auth-p">
                  One platform for every clinical, operational and financial workflow wired end-to-end,
                  persistent, and built to the HMIS specification.
                </div>
              </div>

              {/* 3 Authentic Feature Badges from localhost:3002/login */}
              <div className="showcase__auth-features">
                <div className="showcase__auth-feat">
                  <div className="showcase__auth-feat-icon">
                    <Stethoscope size={15} />
                  </div>
                  <div>
                    <div className="showcase__auth-feat-title">Whole-hospital clinical OS</div>
                    <div className="showcase__auth-feat-desc">
                      OPD, IPD, ED, OT, ICU, pharmacy &amp; labs in one console.
                    </div>
                  </div>
                </div>

                <div className="showcase__auth-feat">
                  <div className="showcase__auth-feat-icon">
                    <ShieldCheck size={15} />
                  </div>
                  <div>
                    <div className="showcase__auth-feat-title">ABDM-ready &amp; compliant</div>
                    <div className="showcase__auth-feat-desc">
                      ABHA, consent, RBAC, audit chains and PII encryption.
                    </div>
                  </div>
                </div>

                <div className="showcase__auth-feat">
                  <div className="showcase__auth-feat-icon">
                    <FileCheck2 size={15} />
                  </div>
                  <div>
                    <div className="showcase__auth-feat-title">Clinical Workflows</div>
                    <div className="showcase__auth-feat-desc">
                      Automated order validation, clinical protocols &amp; bed management.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="showcase__sb-footer">
              <span className="showcase__status-dot" />
              <span>Ready to serve patients</span>
            </div>
          </div>

          {/* Right Side: Sign-in Form & Full Role Matrix matching Image 4 */}
          <div className="showcase__auth-right">
            <div className="showcase__login-box">
              <div className="showcase__login-h">Welcome back</div>
              <div className="showcase__login-sub">Sign in to your HMIS console.</div>
              <div className="showcase__input-mock">you@hospital.in</div>
              <div className="showcase__input-mock">••••••••••••</div>
              <div className="showcase__btn-mock">
                <Lock size={12} />
                <span>Sign In</span>
              </div>
              <div className="showcase__abha-mock">Continue with ABHA</div>
            </div>

            <div className="showcase__chip-groups">
              <div className="showcase__chip-meta">DEMO ACCOUNTS · PASSWORD HMIS@2026</div>

              <div className="showcase__chip-label">ROLES ({ALL_ROLES.length})</div>
              <div className="showcase__chips">
                {ALL_ROLES.map((r) => (
                  <span key={r} className="showcase__chip">
                    {r}
                  </span>
                ))}
              </div>

              <div className="showcase__chip-label">DEPARTMENTS (SCOPED · {ALL_DEPTS.length})</div>
              <div className="showcase__chips">
                {ALL_DEPTS.map((r) => (
                  <span key={r} className="showcase__chip">
                    {r}
                  </span>
                ))}
              </div>

              <div className="showcase__chip-label">SERVICE &amp; SUPPORT ({ALL_SUPPORT.length})</div>
              <div className="showcase__chips">
                {ALL_SUPPORT.map((r) => (
                  <span key={r} className="showcase__chip">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
