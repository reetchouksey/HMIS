import React from 'react';
import { config } from '../config';
import { FOOTER_CONTENT } from '../content';
import { BrandMark } from './BrandMark';
import './Footer.css';

function resolveHref(href) {
  if (href === 'CONSOLE_URL') return config.CONSOLE_URL;
  if (href === 'PORTAL_URL') return config.PORTAL_URL;
  if (href === 'STATUS_URL') return config.STATUS_URL;
  return href;
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-col">
            <a href="#top" className="footer__brand">
              <BrandMark size={30} />
              <span className="footer__brand-name">HMIS</span>
            </a>
            <p className="footer__note">{FOOTER_CONTENT.brandNote}</p>
            <p className="footer__contact">
              Contact:{' '}
              <a href={`mailto:${config.SUPPORT_EMAIL}`}>{config.SUPPORT_EMAIL}</a>
            </p>
          </div>

          <div className="footer__cols">
            {FOOTER_CONTENT.columns.map((col) => (
              <div key={col.title} className="footer__col">
                <div className="footer__col-title">{col.title}</div>
                <ul>
                  {col.links.map((link) => {
                    const resolved = resolveHref(link.href);
                    return (
                      <li key={link.label}>
                        <a
                          href={resolved}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span>{FOOTER_CONTENT.madeIn}</span>
          <span>Enterprise Security &amp; ISO 27001 Aligned</span>
        </div>
      </div>
    </footer>
  );
}

