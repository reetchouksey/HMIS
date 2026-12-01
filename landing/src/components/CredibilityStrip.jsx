import React from 'react';
import { Building2, Layers, Shield, Users } from 'lucide-react';
import { CREDIBILITY_ITEMS } from '../content';
import './CredibilityStrip.css';

const STAT_ICONS = [Users, Layers, Shield, Building2];

export function CredibilityStrip() {
  return (
    <section className="stats-bar" aria-label="Platform scale facts">
      <div className="container">
        <div className="stats-bar__grid">
          {CREDIBILITY_ITEMS.map((item, idx) => {
            const Icon = STAT_ICONS[idx] || Shield;
            return (
              <div key={item.label} className="stats-bar__item">
                <div className="stats-bar__icon" aria-hidden="true">
                  <Icon size={18} />
                </div>
                <div className="stats-bar__text">
                  <div className="stats-bar__value">{item.value}</div>
                  <div className="stats-bar__label">{item.label}</div>
                  <div className="stats-bar__detail">{item.detail}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
