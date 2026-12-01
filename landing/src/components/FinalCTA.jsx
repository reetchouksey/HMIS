import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { config } from '../config';
import { FINAL_CTA_CONTENT } from '../content';
import { Reveal } from './Reveal';
import './FinalCTA.css';

const ROLE_OPTIONS = [
  'Hospital Owner / Promoter',
  'CMO / Medical Director',
  'CIO / IT Head',
  'Hospital Administrator / Ops',
  'Department Head',
  'Quality / DPO',
  'Other',
];

const INITIAL_FORM = {
  name: '',
  hospital: '',
  role: 'CMO / Medical Director',
  phone: '',
  email: '',
};

export function FinalCTA() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'submitted'

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your full name.';
    if (!form.hospital.trim()) next.hospital = 'Enter your hospital or organization name.';
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Enter a valid 10-digit phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid work email address.';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    const payload = {
      ...form,
      submittedAt: new Date().toISOString(),
    };

    try {
      if (config.DEMO_ENDPOINT) {
        await fetch(config.DEMO_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        console.info('[HMIS Demo Request Submitted]', payload);
      }
      setStatus('submitted');
      setForm(INITIAL_FORM);
    } catch (err) {
      console.error('Demo request submission error:', err);
      setStatus('submitted');
    }
  };

  return (
    <section id="book-demo" className="section">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-grid">
            <Reveal className="cta-copy">
              <span className="cta-eyebrow">{FINAL_CTA_CONTENT.eyebrow}</span>
              <h2 className="cta-title">{FINAL_CTA_CONTENT.headline}</h2>
              <p className="cta-lead">{FINAL_CTA_CONTENT.lead}</p>

              <ul className="cta-list">
                {FINAL_CTA_CONTENT.checklist.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} className="cta-list__icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="cta-links">
                <a href="#roles" className="cta-link-btn cta-link-btn--outline">
                  <span>Explore the 54 roles</span>
                </a>
              </div>
            </Reveal>

            <Reveal className="cta-form-card">
              {status === 'submitted' ? (
                <div className="cta-success" role="status" aria-live="polite">
                  <CheckCircle2 size={28} className="cta-success__icon" />
                  <h3>Demo request received</h3>
                  <p>
                    Thank you! Our clinical solutions team will review your hospital requirements and reach out within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => setStatus('idle')}
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="cta-form">
                  <div className="cta-form__head">
                    <h3>Request a Demo</h3>
                    <p>For hospital leadership, medical directors, and CIO/IT teams.</p>
                  </div>

                  <div className="form-field">
                    <label htmlFor="demo-name">Full name</label>
                    <input
                      id="demo-name"
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Dr. Ananya Rao"
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="demo-hospital">Hospital / Organization</label>
                    <input
                      id="demo-hospital"
                      type="text"
                      value={form.hospital}
                      onChange={handleChange('hospital')}
                      placeholder="e.g. City Care Multispecialty Hospital Network"
                      aria-invalid={Boolean(errors.hospital)}
                    />
                    {errors.hospital && <span className="form-error">{errors.hospital}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="demo-role">Leadership Role</label>
                      <select id="demo-role" value={form.role} onChange={handleChange('role')}>
                        {ROLE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="demo-phone">Phone (+91)</label>
                      <input
                        id="demo-phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder="+91 98000 00000"
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="demo-email">Work email</label>
                    <input
                      id="demo-email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="you@hospital.in"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <button
                    type="submit"
                    className="btn btn--primary cta-form__submit"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? 'Submitting...' : 'Request Demo'}
                  </button>

                  <div className="cta-form__guarantee">
                    <span>🔒 NDA Protected · Direct Hospital Consultation</span>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
