import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { COMPLIANCE_CONTENT } from '../content';
import { Reveal } from './Reveal';
import './Compliance.css';

export function Compliance() {
  return (
    <section id="compliance" className="section section--contrast">
      <div className="container compliance-layout">
        <div className="compliance-intro">
          <Reveal>
            <span className="eyebrow">{COMPLIANCE_CONTENT.eyebrow}</span>
            <h2>{COMPLIANCE_CONTENT.headline}</h2>
            <p className="section-lead">{COMPLIANCE_CONTENT.lead}</p>
          </Reveal>

          <Reveal className="compliance-disclaimer">
            <ShieldAlert size={16} className="compliance-disclaimer__icon" />
            <p>{COMPLIANCE_CONTENT.disclaimer}</p>
          </Reveal>
        </div>

        <div className="compliance-stack" role="list" aria-label="Security and compliance layers">
          {COMPLIANCE_CONTENT.layers.map((layer) => (
            <Reveal key={layer.step} className="compliance-layer" as="div">
              <div className="compliance-layer__num" aria-hidden="true">
                {layer.step}
              </div>
              <div className="compliance-layer__content">
                <h3>{layer.title}</h3>
                <p>{layer.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
