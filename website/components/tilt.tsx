'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Tilts `[data-tilt]` children toward the mouse and moves a spotlight with
 * it. One delegated listener serves the whole group.
 */
export function Tilt({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active: HTMLElement | null = null;

    function reset(card: HTMLElement | null) {
      card?.style.removeProperty('--tilt-x');
      card?.style.removeProperty('--tilt-y');
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      const card =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>('[data-tilt]')
          : null;
      if (card !== active) {
        reset(active);
        active = card;
      }
      if (!card) return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      card.style.setProperty('--spot-x', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--spot-y', `${(y * 100).toFixed(1)}%`);
      if (still.matches) return;
      card.style.setProperty('--tilt-x', `${((0.5 - y) * 5).toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${((x - 0.5) * 6).toFixed(2)}deg`);
    }

    function onLeave() {
      reset(active);
      active = null;
    }

    element.addEventListener('pointermove', onMove);
    element.addEventListener('pointerleave', onLeave);
    return () => {
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
