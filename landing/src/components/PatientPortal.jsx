import React, { useState } from 'react';
import {
  Calendar,
  ClipboardList,
  ExternalLink,
  FileText,
  FlaskConical,
  Phone,
  Receipt,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { config } from '../config';
import { PATIENT_PORTAL_CONTENT } from '../content';
import { BrandMark } from './BrandMark';
import { Reveal } from './Reveal';
import './PatientPortal.css';

const PILLAR_ICONS = [ClipboardList, ShieldCheck, Smartphone];

const PORTAL_COPY = {
  greeting: 'My Health · Patient Portal',
  hospital: 'HMIS Demo Hospital · Multi-Specialty',
  abha: 'ABHA ID: Verified & Linked (14-8291-xxxx)',
  tabs: [
    {
      id: 'appts',
      label: 'Appointments',
      icon: Calendar,
      value: 'Dr. Rao · Cardiology OPD',
      sub: 'Today, 02:30 PM · Room 204 · Confirmed Booking',
    },
    {
      id: 'rx',
      label: 'Prescriptions',
      icon: FileText,
      value: 'Digital E-Prescription #Rx-8821',
      sub: 'Atorvastatin 20mg, Metoprolol 25mg · Signed by Dr. Rao',
    },
    {
      id: 'labs',
      label: 'Lab results',
      icon: FlaskConical,
      value: 'Lipid Profile & Troponin-I',
      sub: 'Verified & Digitally Signed by Pathologist · Ready to Download',
    },
    {
      id: 'bills',
      label: 'Bills & Invoices',
      icon: Receipt,
      value: 'Itemized Billing Ledger #INV-9041',
      sub: '₹2,450 · Reconciled via Cashless Insurance Pre-Auth',
    },
  ],
};

export function PatientPortal() {
  const [screen, setScreen] = useState('signin'); // default to 'signin' matching user's reference images
  const [authTab, setAuthTab] = useState('signin'); // 'signin' | 'create'

  return (
    <section id="patient-portal" className="section section--ice bg-grid">
      <div className="container portal-grid portal-grid--mirrored">
        {/* Left Side: Editorial Pitch & Security Pillars */}
        <Reveal className="portal-copy">
          <span className="eyebrow">{PATIENT_PORTAL_CONTENT.eyebrow}</span>
          <h2>{PATIENT_PORTAL_CONTENT.headline}</h2>
          <p className="section-lead">{PATIENT_PORTAL_CONTENT.lead}</p>

          <div className="portal-pillars">
            {PATIENT_PORTAL_CONTENT.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] || ShieldCheck;
              return (
                <div key={pillar.title} className="portal-pillar">
                  <div className="portal-pillar__icon">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="portal-lang-note">{PATIENT_PORTAL_CONTENT.languagesNote}</p>

          <div className="portal-actions">
            <a
              href={config.PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <span>{PATIENT_PORTAL_CONTENT.cta}</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </Reveal>

        {/* Right Side: Interactive Portal Application Window matching Images 2 & 3 */}
        <div className="portal-window-wrap">
          <div className="portal-window" aria-label="HMIS My Health portal preview">
            {/* Window Browser Chrome Header */}
            <div className="portal-window__chrome">
              <div className="portal-window__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="portal-window__url">myhealth.hospital.in/login</span>

              {/* View Switcher: Sign-in Form vs Health Records */}
              <div className="portal-window__switch" role="tablist" aria-label="Portal preview mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={screen === 'signin'}
                  className={screen === 'signin' ? 'is-active' : ''}
                  onClick={() => setScreen('signin')}
                >
                  Portal Sign-in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={screen === 'records'}
                  className={screen === 'records' ? 'is-active' : ''}
                  onClick={() => setScreen('records')}
                >
                  Records Ledger
                </button>
              </div>
            </div>

            {screen === 'signin' ? (
              /* Authentic Sign-in Form matching Image 2 & Image 3 */
              <div className="portal-auth-view bg-grid">
                <div className="portal-auth__head">
                  <div className="portal-auth__brand">
                    <BrandMark size={26} label="HMIS My Health" />
                    <div>
                      <div className="portal-auth__title">HMIS · My Health</div>
                      <div className="portal-auth__hospital">HMIS Demo Hospital</div>
                    </div>
                  </div>
                  <div className="portal-auth__greeting">Sign in to My Health</div>
                  <div className="portal-auth__hint">
                    Enter your phone number to get a one-time code.
                  </div>
                </div>

                <div className="portal-auth__seg" role="tablist" aria-label="Account mode">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={authTab === 'signin'}
                    className={authTab === 'signin' ? 'is-active' : ''}
                    onClick={() => setAuthTab('signin')}
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={authTab === 'create'}
                    className={authTab === 'create' ? 'is-active' : ''}
                    onClick={() => setAuthTab('create')}
                  >
                    Create account
                  </button>
                </div>

                <div className="portal-auth__field">
                  <label htmlFor="patient-phone" className="portal-auth__label">
                    Phone number
                  </label>
                  <div className="portal-auth__input-row">
                    <span className="portal-auth__prefix">+91</span>
                    <input
                      id="patient-phone"
                      type="tel"
                      className="portal-auth__input"
                      placeholder="98000 00000"
                      readOnly
                      value="98000 00000"
                      aria-label="Demo mobile phone number"
                    />
                  </div>
                  <span className="portal-auth__helper">Enter your 10-digit mobile number.</span>
                </div>

                <button type="button" className="portal-auth__cta">
                  <Phone size={14} />
                  <span>Send code</span>
                </button>

                <div className="portal-auth__foot">
                  <ShieldCheck size={13} />
                  <span>Protected with 256-bit Encryption · ABDM-ready</span>
                </div>
              </div>
            ) : (
              /* Patient Records & Prescription Ledger */
              <div className="portal-records-view">
                <div className="portal-records__bar">
                  <div>
                    <div className="portal-records__user">{PORTAL_COPY.greeting}</div>
                    <div className="portal-records__abha">{PORTAL_COPY.abha}</div>
                  </div>
                  <span className="portal-records__badge">
                    <ShieldCheck size={12} />
                    <span>ABHA Linked</span>
                  </span>
                </div>

                <div className="portal-records__cards">
                  {PORTAL_COPY.tabs.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.id} className="portal-record-card">
                        <div className="portal-record-card__icon">
                          <Icon size={15} />
                        </div>
                        <div className="portal-record-card__body">
                          <div className="portal-record-card__label">{item.label}</div>
                          <div className="portal-record-card__value">{item.value}</div>
                          <div className="portal-record-card__sub">{item.sub}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="portal-records__foot">
                  <ShieldCheck size={13} />
                  <span>Encrypted end-to-end · Audit chained to Patient ABHA</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
