import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const STORAGE_KEY = 'hmis-theme';

/**
 * Configurable Soft Circular Reveal constants.
 * Adjust duration (700–900ms) and easing here.
 */
export const THEME_TRANSITION_DURATION = 800;
export const THEME_TRANSITION_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
export const THEME_FALLBACK_DURATION = 500;
export const THEME_REDUCED_DURATION = 150;

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Storage or matchMedia may be restricted
  }
  return 'dark'; // Default to the deep navy blue sovereign theme
}

function persistTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage write failures
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);
  const isTransitioningRef = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => {
    persistTheme(theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const toggleTheme = useCallback(
    async (event) => {
      if (isTransitioningRef.current) return;

      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      const root = document.documentElement;
      const prefersReducedMotion =
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

      const applySync = () => {
        root.setAttribute('data-theme', nextTheme);
        flushSync(() => {
          setTheme(nextTheme);
        });
      };

      if (prefersReducedMotion) {
        if (typeof document.startViewTransition === 'function') {
          isTransitioningRef.current = true;
          try {
            const transition = document.startViewTransition(() => {
              root.classList.add('theme-vt-snap');
              applySync();
            });
            await transition.ready;
            root.animate(
              { opacity: [0, 1] },
              {
                duration: THEME_REDUCED_DURATION,
                easing: 'ease',
                pseudoElement: '::view-transition-new(root)',
              }
            );
            await transition.finished;
          } catch {
            applySync();
          } finally {
            root.classList.remove('theme-vt-snap');
            isTransitioningRef.current = false;
          }
          return;
        }

        isTransitioningRef.current = true;
        root.classList.add('theme-reduced-fade');
        applySync();
        timerRef.current = setTimeout(() => {
          root.classList.remove('theme-reduced-fade');
          isTransitioningRef.current = false;
        }, THEME_REDUCED_DURATION);
        return;
      }

      const buttonEl = event?.currentTarget;
      const rect = buttonEl?.getBoundingClientRect?.();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      if (typeof document.startViewTransition === 'function') {
        isTransitioningRef.current = true;
        try {
          const transition = document.startViewTransition(() => {
            root.classList.add('theme-vt-snap');
            applySync();
          });

          await transition.ready;

          const reveal = root.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
            },
            {
              duration: THEME_TRANSITION_DURATION,
              easing: THEME_TRANSITION_EASING,
              pseudoElement: '::view-transition-new(root)',
            }
          );

          await Promise.all([transition.finished, reveal.finished]).catch(() => { });
        } catch {
          applySync();
        } finally {
          root.classList.remove('theme-vt-snap');
          isTransitioningRef.current = false;
        }
        return;
      }

      isTransitioningRef.current = true;
      root.classList.add('theme-transitioning');
      applySync();
      timerRef.current = setTimeout(() => {
        root.classList.remove('theme-transitioning');
        isTransitioningRef.current = false;
      }, THEME_FALLBACK_DURATION);
    },
    [theme]
  );

  return { theme, toggleTheme };
}
