import React, { useState } from 'react';
import { Check, ShieldCheck, Stethoscope, Server, DollarSign, Award } from 'lucide-react';
import { ENTERPRISE_PERSONAS } from '../content';
import { Reveal } from './Reveal';
import './EnterprisePersonas.css';

const PERSONA_ICONS = {
  cmo: Stethoscope,
  cio: Server,
  cfo: DollarSign,
  dpo: Award,
};

export function EnterprisePersonas() {
  const [activeId, setActiveId] = useState(ENTERPRISE_PERSONAS.personas[0].id);

  const activePersona =
    ENTERPRISE_PERSONAS.personas.find((p) => p.id === activeId) ||
    ENTERPRISE_PERSONAS.personas[0];

  const IconComponent = PERSONA_ICONS[activePersona.id] || ShieldCheck;

  return (
    <section id="leadership" className="section section--white">
      <div className="container">
        <Reveal className="section-header section-header--center">
          <span className="eyebrow">{ENTERPRISE_PERSONAS.eyebrow}</span>
          <h2>{ENTERPRISE_PERSONAS.headline}</h2>
          <p className="section-lead">{ENTERPRISE_PERSONAS.lead}</p>
        </Reveal>

        {/* Persona Selector Tabs */}
        <div className="personas-tabs" role="tablist" aria-label="Solutions by hospital leadership role">
          {ENTERPRISE_PERSONAS.personas.map((persona) => {
            const isSelected = persona.id === activePersona.id;
            const TabIcon = PERSONA_ICONS[persona.id] || ShieldCheck;
            return (
              <button
                key={persona.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`personas-tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => setActiveId(persona.id)}
              >
                <TabIcon size={16} />
                <span>{persona.tab || persona.role}</span>
              </button>
            );
          })}
        </div>

        {/* Active Persona Showcase Board */}
        <Reveal className="persona-board">
          <div className="persona-board__main">
            <div className="persona-board__tag-row">
              <span className="persona-board__badge">
                <IconComponent size={14} />
                <span>{activePersona.tag}</span>
              </span>
              <span className="persona-board__role-label">{activePersona.role}</span>
            </div>

            <h3 className="persona-board__title">{activePersona.title}</h3>
            <p className="persona-board__summary">{activePersona.summary}</p>

            <ul className="persona-board__points">
              {activePersona.points.map((pt) => (
                <li key={pt}>
                  <Check size={16} className="persona-board__check" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="persona-board__aside">
            <div className="persona-metrics-card">
              <div className="persona-metrics-card__head">
                <ShieldCheck size={16} />
                <span>Clinical SLA &amp; ROI Impact</span>
              </div>
              <div className="persona-metrics-grid">
                {activePersona.metrics.map((m) => (
                  <div key={m.k} className="persona-metric-item">
                    <span className="persona-metric-val">{m.v}</span>
                    <span className="persona-metric-key">{m.k}</span>
                  </div>
                ))}
              </div>
              <div className="persona-metrics-card__foot">
                <span>Verified in production across multi-specialty hospital networks</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

