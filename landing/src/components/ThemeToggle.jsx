import React from 'react';
import { Moon, Sun } from 'lucide-react';
import './ThemeToggle.css';

export function ThemeToggle({ theme, onToggle, className = '' }) {
  const isDark = theme === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`.trim()}
      onClick={(e) => onToggle(e)}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
    >
      <span className="theme-toggle__icons" aria-hidden="true">
        <Sun
          size={16}
          strokeWidth={2}
          className={`theme-toggle__icon theme-toggle__icon--sun ${isDark ? 'is-active' : ''}`}
        />
        <Moon
          size={16}
          strokeWidth={2}
          className={`theme-toggle__icon theme-toggle__icon--moon ${!isDark ? 'is-active' : ''}`}
        />
      </span>
    </button>
  );
}
