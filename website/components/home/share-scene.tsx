'use client';

import { Plus } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { LogoMark } from '@/components/logo-mark';

/**
 * Where each window stands on the floor, in its 400×400 units, and how far
 * it turns toward the hub. The windows form an arc behind the hub.
 */
const tabs = [
  { name: 'Tab 1', x: 72, y: 160, turn: -9 },
  { name: 'Tab 2', x: 200, y: 96, turn: 0 },
  { name: 'Tab 3', x: 328, y: 160, turn: 9 },
];
const HUB = { x: 200, y: 300 };
/** How long a pulse takes along one wire. */
const LEG_MS = 650;

interface Flow {
  id: number;
  from: number;
  step: 'action' | 'state';
}

/**
 * Three windows share one app in a SharedWorker. A click sends an action to
 * the hub, and the hub sends the new state back to every window. It plays
 * by itself while on screen; the real thing is on the examples page.
 */
export function ShareScene() {
  const root = useRef<HTMLDivElement>(null);
  const send = useRef<(from: number) => void>(() => {});
  const [count, setCount] = useState(3);
  const [flow, setFlow] = useState<Flow | null>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timers = new Set<number>();
    let busy = false;
    // A click during a delivery waits for it to finish.
    let queued: number | null = null;
    let id = 0;
    let visible = false;
    let quietUntil = 0;
    let next = 0;

    const later = (run: () => void, ms: number) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        run();
      }, ms);
      timers.add(timer);
    };

    const deliver = (from: number) => {
      if (busy) {
        queued = from;
        return;
      }
      if (still.matches) {
        setCount((value) => value + 1);
        return;
      }
      busy = true;
      const current = ++id;
      setFlow({ id: current, from, step: 'action' });
      later(() => setFlow({ id: current, from, step: 'state' }), LEG_MS);
      later(() => setCount((value) => value + 1), LEG_MS * 2 - 60);
      later(
        () => {
          setFlow(null);
          busy = false;
          if (queued === null) return;
          const nextFrom = queued;
          queued = null;
          deliver(nextFrom);
        },
        LEG_MS * 2 + 120
      );
    };

    send.current = (from) => {
      // Let the visitor play without the loop interrupting.
      quietUntil = performance.now() + 7000;
      deliver(from);
    };

    const loop = window.setInterval(() => {
      if (!visible || document.hidden || still.matches || busy) return;
      if (performance.now() < quietUntil) return;
      deliver(next);
      next = (next + 1) % tabs.length;
    }, 3200);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(element);

    return () => {
      window.clearInterval(loop);
      for (const timer of timers) window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="share-scene" ref={root} data-reveal="" aria-hidden="true">
      <div className="share-floor">
        <span className="share-ring" />
        <svg className="share-wires" viewBox="0 0 400 400">
          {tabs.map((tab, i) => {
            const wire = `M${HUB.x} ${HUB.y}L${tab.x} ${tab.y}`;
            const lit = flow && (flow.step === 'state' || flow.from === i);
            return (
              <g key={tab.name}>
                <path d={wire} />
                {lit && (
                  <path
                    className="share-pulse"
                    data-step={flow.step}
                    d={wire}
                    key={`${flow.id}-${flow.step}`}
                    pathLength={100}
                  />
                )}
              </g>
            );
          })}
        </svg>
        {tabs.map((tab) => (
          <span
            className="share-shadow"
            key={tab.name}
            style={
              {
                left: `${tab.x / 10}em`,
                top: `${tab.y / 10}em`,
                '--turn': `${tab.turn}deg`,
              } as CSSProperties
            }
          />
        ))}
        <div
          className="share-hub"
          data-flash={flow?.step === 'state' || undefined}
          style={{
            left: `${HUB.x / 10}em`,
            bottom: `${(400 - HUB.y) / 10}em`,
          }}
        >
          <span className="share-hub-core">
            <LogoMark />
          </span>
          <b>SharedWorker</b>
          <span>server app</span>
        </div>
        {tabs.map((tab, i) => (
          <div
            className="share-window"
            data-sending={flow?.from === i || undefined}
            key={tab.name}
            style={
              {
                left: `${tab.x / 10}em`,
                bottom: `${(400 - tab.y) / 10}em`,
                '--turn': `${tab.turn}deg`,
              } as CSSProperties
            }
          >
            <div className="share-window-bar">
              <i />
              <i />
              <i />
              <span>{tab.name}</span>
            </div>
            <div className="share-window-body">
              <span>Shared count</span>
              <output key={count}>{count}</output>
              <button
                type="button"
                tabIndex={-1}
                onClick={() => send.current(i)}
              >
                <Plus />
                <span>Increase</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
