import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { PROBLEM_SOLUTION } from '../content';
import { Reveal } from './Reveal';
import './ProblemSolution.css';

export function ProblemSolution() {
  return (
    <section className="section section--mint">
      <div className="container">
        <Reveal className="section-header">
          <span className="eyebrow">{PROBLEM_SOLUTION.eyebrow}</span>
          <h2>{PROBLEM_SOLUTION.headline}</h2>
          <p className="section-lead">{PROBLEM_SOLUTION.lead}</p>
        </Reveal>

        <Reveal className="ps-board">
          <div className="ps-col ps-col--before">
            <div className="ps-col__head">
              <span className="ps-col__tag">Fragmented hospital stack</span>
              <span className="ps-col__meta">Manual handoffs · Re-keyed orders</span>
            </div>

            <div className="ps-nodes">
              {PROBLEM_SOLUTION.disconnectedSystems.map((sys) => (
                <div key={sys.name} className="ps-node">
                  <div className="ps-node__name">{sys.name}</div>
                  <div className="ps-node__issue">
                    <AlertCircle size={12} />
                    <span>{sys.issue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ps-bridge" aria-hidden="true">
            <svg viewBox="0 0 64 180" className="ps-bridge__svg">
              <path
                d="M6 20 C 32 20, 32 90, 58 90 M6 65 C 30 65, 32 90, 58 90 M6 115 C 30 115, 32 90, 58 90 M6 160 C 32 160, 32 90, 58 90"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx="58" cy="90" r="4" fill="var(--accent)" />
            </svg>
          </div>

          <div className="ps-col ps-col--after">
            <div className="ps-col__head">
              <span className="ps-col__tag ps-col__tag--accent">HMIS Unified Platform</span>
              <span className="ps-col__meta">One persistent HMIS ledger</span>
            </div>

            <div className="ps-core">
              <div className="ps-core__spine">
                <span>UHID + ABHA</span>
                <span>Clinical Orders</span>
                <span>Inventory &amp; Billing</span>
                <span>Security Audit Chain</span>
              </div>

              <ul className="ps-outcomes">
                {PROBLEM_SOLUTION.hmisOutcomes.map((outcome) => (
                  <li key={outcome} className="ps-outcome">
                    <CheckCircle2 size={16} className="ps-outcome__icon" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

