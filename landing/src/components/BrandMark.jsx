import React from 'react';

/**
 * Circular "H" mark matching HMIS Console and HMIS My Health.
 */
export function BrandMark({ size = 32, label = 'HMIS' }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: '9999px',
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-primary-ink)',
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: Math.round(size * 0.44),
        lineHeight: 1,
        flexShrink: 0,
      }}
      aria-label={label}
    >
      H
    </span>
  );
}
