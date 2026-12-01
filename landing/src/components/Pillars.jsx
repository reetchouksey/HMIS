import React from 'react';
import { Activity, Lock, Workflow } from 'lucide-react';
import { PILLARS_CONTENT } from '../content';
import { Reveal } from './Reveal';
import './Pillars.css';

export function Pillars() {
  const [clinical, compliance, automation] = PILLARS_CONTENT.pillars;

  return (
    <section id="pillars" className="section section--ice">
      <div className="container">
        <Reveal className="section-header section-header--center">
          <span className="eyebrow">{PILLARS_CONTENT.eyebrow}</span>
          <h2>{PILLARS_CONTENT.headline}</h2>
          <p className="section-lead">{PILLARS_CONTENT.lead}</p>
        </Reveal>

        <div className="expertise-grid">
          <Reveal className="expertise-card">
            <div className="expertise-card__icon" aria-hidden="true">
              <Activity size={20} />
            </div>
            <span className="expertise-card__tag">{clinical.tag}</span>
            <h3>{clinical.title}</h3>
            <p>{clinical.summary}</p>
            <div className="expertise-snippet" aria-label="Sample clinical order flow">
              <div className="expertise-snippet__row">
                <span className="expertise-snippet__badge">OPD-408</span>
                <span>Doctor signs consult order</span>
                <span className="expertise-snippet__time">10:14</span>
              </div>
              <div className="expertise-snippet__row">
                <span className="expertise-snippet__badge">LAB-914</span>
                <span>Phlebotomy + Lab queue created</span>
                <span className="expertise-snippet__time">10:14</span>
              </div>
              <div className="expertise-snippet__row">
                <span className="expertise-snippet__badge">RX-7721</span>
                <span>Pharmacist dispense + bill posted</span>
                <span className="expertise-snippet__time">10:15</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="expertise-card">
            <div className="expertise-card__icon" aria-hidden="true">
              <Lock size={20} />
            </div>
            <span className="expertise-card__tag">{compliance.tag}</span>
            <h3>{compliance.title}</h3>
            <p>{compliance.summary}</p>
            <div className="expertise-audit">
              <span>Patient Consent</span>
              <code>Granted · ABHA #14-82xx-xxxx</code>
            </div>
          </Reveal>

          <Reveal className="expertise-card">
            <div className="expertise-card__icon" aria-hidden="true">
              <Workflow size={20} />
            </div>
            <span className="expertise-card__tag">{automation.tag}</span>
            <h3>{automation.title}</h3>
            <p>{automation.summary}</p>
            <div className="expertise-audit">
              <span>Automated Workflow</span>
              <code>Bedside orders &amp; nurse sync</code>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
