import React from 'react';
import { useInView } from '../hooks/useInView';

export function Reveal({ children, className = '', as = 'div' }) {
  const [ref, isVisible] = useInView();

  return React.createElement(
    as,
    {
      ref,
      className: `reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim(),
    },
    children
  );
}
