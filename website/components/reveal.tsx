'use client';

import { useEffect } from 'react';

/**
 * Fades `[data-reveal]` elements in as they scroll into view. Content stays
 * visible without JavaScript: elements are only hidden once this runs, and
 * anything already on screen is revealed before that.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const elements = [
      ...document.querySelectorAll<HTMLElement>('[data-reveal]'),
    ];
    if (!('IntersectionObserver' in window) || elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-shown', 'in');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    // What is already on screen stays put; the rest animates in later.
    for (const element of elements) {
      const { top } = element.getBoundingClientRect();
      if (top < window.innerHeight) element.setAttribute('data-shown', '');
      else observer.observe(element);
    }
    document.documentElement.dataset.reveal = 'on';

    return () => {
      observer.disconnect();
      delete document.documentElement.dataset.reveal;
    };
  }, []);

  return null;
}
