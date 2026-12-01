import React, { useState } from 'react';
import {
  ArrowUpRight,
  Boxes,
  Check,
  Dna,
  FileSpreadsheet,
  Microscope,
  Network,
  Pill,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
} from 'lucide-react';
import { MODULES_CONTENT } from '../content';
import { Reveal } from './Reveal';
import './ModulesExplorer.css';

// Precision healthcare line icons directly matching HMIS Console
const MODULE_ICONS = {
  clinical: Stethoscope,
  diagnostics: Microscope,
  pharmacy: Pill,
  billing: FileSpreadsheet,
  operations: SlidersHorizontal,
  support: Boxes,
  research: Dna,
  marketplace: Network,
};

export function ModulesExplorer() {
  const [activeId, setActiveId] = useState(MODULES_CONTENT.tabs[0].id);

  const activeTab =
    MODULES_CONTENT.tabs.find((tab) => tab.id === activeId) || MODULES_CONTENT.tabs[0];

  return (
    <section id="modules" className="section section--ice bg-grid">
      <div className="container">
        <Reveal className="section-header section-header--center">
          <span className="eyebrow">{MODULES_CONTENT.eyebrow}</span>
          <h2>{MODULES_CONTENT.headline}</h2>
          <p className="section-lead">{MODULES_CONTENT.lead}</p>
        </Reveal>

        {/* Clean 8-Module Enterprise Grid (Human Design, No Tacky Infinite Marquee) */}
        <div className="modules-grid" role="tablist" aria-label="Hospital functional modules directory">
          {MODULES_CONTENT.tabs.map((tab, idx) => {
            const selected = tab.id === activeTab.id;
            const Icon = MODULE_ICONS[tab.id] || Stethoscope;
            const moduleNumber = String(idx + 1).padStart(2, '0');

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`module-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`module-panel-${tab.id}`}
                className={`module-card ${selected ? 'is-active' : ''}`}
                onClick={() => setActiveId(tab.id)}
              >
                <div className="module-card__top">
                  <div className="module-card__icon-wrap">
                    <Icon size={24} strokeWidth={1.75} />
                  </div>
                  <div className="module-card__top-right">
                    <span className="module-card__num">{moduleNumber}</span>
                    <span className="module-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>

                <div className="module-card__body">
                  <span className="module-card__label">{tab.label}</span>
                  <span className="module-card__desc">{tab.title}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Module Detail Workbench Panel */}
        <Reveal
          key={activeTab.id}
          id={`module-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`module-tab-${activeTab.id}`}
          className="modules-panel"
        >
          <div className="modules-panel__info">
            <span className="modules-panel__badge">{activeTab.label} Module</span>
            <h3>{activeTab.title}</h3>
            <p className="modules-panel__summary">{activeTab.summary}</p>
            <ul className="modules-panel__caps">
              {activeTab.capabilities.map((cap) => (
                <li key={cap}>
                  <Check size={16} className="modules-panel__check" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modules-workflow-card" aria-label={`${activeTab.label} integration overview`}>
            <div className="modules-workflow-card__head">
              <ShieldCheck size={16} />
              <span>Department Workflow Integration</span>
            </div>
            <div className="modules-workflow-card__grid">
              <div className="modules-workflow-item">
                <div className="modules-workflow-item__title">Automated Hand-offs</div>
                <p>Orders, labs, prescriptions, and charges route instantly without paper forms.</p>
              </div>
              <div className="modules-workflow-item">
                <div className="modules-workflow-item__title">Role-Based Scope</div>
                <p>Staff see only the records and actions permitted for their department and shift.</p>
              </div>
              <div className="modules-workflow-item">
                <div className="modules-workflow-item__title">Tamper-Evident Audit</div>
                <p>Every clinical note, medication update, and billing entry is digitally signed.</p>
              </div>
              <div className="modules-workflow-item">
                <div className="modules-workflow-item__title">Real-Time Bed &amp; Queue Sync</div>
                <p>OPD queues, ICU vitals, and ward bed states update across the hospital live.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
