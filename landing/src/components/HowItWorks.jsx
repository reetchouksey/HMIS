import React from 'react';
import { HOW_IT_WORKS_CONTENT } from '../content';
import { Reveal } from './Reveal';
import './HowItWorks.css';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--ice">
      <div className="container">
        <Reveal className="section-header">
          <span className="eyebrow">{HOW_IT_WORKS_CONTENT.eyebrow}</span>
          <h2>{HOW_IT_WORKS_CONTENT.headline}</h2>
          <p className="section-lead">{HOW_IT_WORKS_CONTENT.lead}</p>
        </Reveal>

        <div className="rollout-steps">
          {HOW_IT_WORKS_CONTENT.steps.map((step) => (
            <Reveal key={step.number} className="rollout-step">
              <div className="rollout-step__head">
                <span className="rollout-step__num">{step.number}</span>
                <span className="rollout-step__time">{step.timeline}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

