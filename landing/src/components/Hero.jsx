import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Smartphone, Stethoscope, Users } from 'lucide-react';
import { HERO_CONTENT } from '../content';
import { ProductShowcase } from './ProductShowcase';
import './Hero.css';

export function Hero() {
  const [activeView, setActiveView] = useState('console'); // 'console' | 'auth'

  return (
    <section id="top" className="hero">
      {/* Background blueprint grid and blurred glowing color orbs */}
      <div className="hero__bg-wrap" aria-hidden="true">
        <div className="hero__grid-bg" />
        <div className="hero__glow hero__glow--blue" />
        <div className="hero__glow hero__glow--teal" />
      </div>

      <div className="container hero__container">
        {/* Centered Hero Header */}
        <div className="hero__center">
          {/* Eyebrow Pill: tinted sky background, blue text, small teal dot */}
          <div className="hero__pill">
            <span className="hero__pill-dot" aria-hidden="true" />
            <ShieldCheck size={14} className="hero__pill-icon" />
            <span>{HERO_CONTENT.eyebrow}</span>
          </div>

          {/* Headline in navy with blue-to-teal gradient text on Sovereign Operating System */}
          <h1 className="hero__title">
            The <span className="hero__gradient-text">Sovereign Operating System</span> for Modern Hospital Networks.
          </h1>

          {/* Body subheadline */}
          <p className="hero__sub">{HERO_CONTENT.subheadline}</p>

          {/* Call to Actions: 48px height, 16px gap */}
          <div className="hero__ctas">
            <a href="#book-demo" className="btn btn--primary hero__btn">
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight size={16} />
            </a>
            <a href="#pillars" className="btn btn--secondary hero__btn">
              <span>{HERO_CONTENT.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* 3 Equal-Width Feature Cards sharing the EXACT same width and grid edges as the dashboard */}
        <div className="hero__cards-grid">
          <div className="card card--accent-blue hero__card">
            <div className="icon-tile icon-tile--blue">
              <Stethoscope size={20} />
            </div>
            <div className="hero__card-text">
              <h3 className="hero__card-title">Whole-Hospital Clinical OS</h3>
              <p className="hero__card-sub">OPD, IPD, OT, ICU, Labs &amp; Rx in one console</p>
            </div>
          </div>

          <div className="card card--accent-teal hero__card">
            <div className="icon-tile icon-tile--teal">
              <ShieldCheck size={20} />
            </div>
            <div className="hero__card-text">
              <h3 className="hero__card-title">Private &amp; Consent-Protected</h3>
              <p className="hero__card-sub">Consent-first access, encryption &amp; immutable audit</p>
            </div>
          </div>

          <div className="card card--accent-indigo hero__card">
            <div className="icon-tile icon-tile--indigo">
              <Smartphone size={20} />
            </div>
            <div className="hero__card-text">
              <h3 className="hero__card-title">ABHA-Linked Health ID</h3>
              <p className="hero__card-sub">National ABDM network ready with instant sync</p>
            </div>
          </div>
        </div>

        {/* Hero Interactive Application Stage (Full Container Width, 24px Radius) */}
        <div className="hero__stage-wrap">
          <div className="hero__showcase-frame">
            <ProductShowcase
              view={activeView}
              onChangeView={(mode) => setActiveView(mode)}
            />
          </div>

          {/* View Selector Below Showcase */}
          <div className="hero__view-tabs" role="tablist" aria-label="Console preview selection">
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'console'}
              className={`hero__view-tab ${activeView === 'console' ? 'is-active' : ''}`}
              onClick={() => setActiveView('console')}
            >
              <Users size={14} />
              <span>Interactive Clinical Console</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'auth'}
              className={`hero__view-tab ${activeView === 'auth' ? 'is-active' : ''}`}
              onClick={() => setActiveView('auth')}
            >
              <Smartphone size={14} />
              <span>Role Sign-In &amp; Demo Access</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
