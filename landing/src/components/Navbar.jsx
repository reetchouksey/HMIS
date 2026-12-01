import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { config } from '../config';
import { NAV_LINKS } from '../content';
import { BrandMark } from './BrandMark';
import { ThemeToggle } from './ThemeToggle';
import './Navbar.css';

export function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className={`navbar-wrap ${scrolled ? 'navbar-wrap--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#top" className="navbar__brand" aria-label="HMIS Home">
          <BrandMark size={32} />
          <span className="navbar__wordmark">
            <span className="navbar__name">HMIS</span>
            <span className="navbar__sub">Hospital Management Information System</span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="navbar__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href={config.CONSOLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__signin"
          >
            Sign in
          </a>
          <a href="#book-demo" className="navbar__cta">
            Request Demo
          </a>
          <button
            type="button"
            className="navbar__menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="navbar__mobile" aria-label="Mobile navigation">
          <div className="container navbar__mobile-inner">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="navbar__mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="navbar__mobile-theme">
              <span>Appearance ({theme === 'dark' ? 'Dark' : 'Light'})</span>
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
            <div className="navbar__mobile-ctas">
              <a
                href={config.CONSOLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                Sign in
              </a>
              <a
                href="#book-demo"
                className="btn btn--primary"
                onClick={() => setMenuOpen(false)}
              >
                Request Demo
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
