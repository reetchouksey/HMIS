import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../content';
import { Reveal } from './Reveal';
import './FAQ.css';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section section--white">
      <div className="container faq-layout">
        <Reveal className="faq-intro">
          <span className="eyebrow">Questions &amp; Answers</span>
          <h2>Straight answers before you schedule a call.</h2>
          <p className="section-lead">
            Direct details on ABDM compatibility, regulatory compliance, phased rollout, and data residency in India.
          </p>
          <div className="faq-intro__action">
            <a href="#book-demo" className="btn btn--secondary btn--sm">
              Request Demo
            </a>
          </div>
        </Reveal>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3 className="faq-item__heading">
                  <button
                    id={btnId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      className={`faq-chevron ${isOpen ? 'is-open' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} role="region" aria-labelledby={btnId} className="faq-panel">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
