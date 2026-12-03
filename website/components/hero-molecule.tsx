'use client';

import { useEffect, useRef, useState } from 'react';
import {
  logoCorners as corners,
  logoPoint as point,
  logoSpokes as spokes,
} from './logo-mark';

/**
 * The logo as a static picture. It shows until the 3D scene draws its first
 * frame, and stays when WebGL is unavailable.
 */
function Poster() {
  return (
    <svg
      className="hero-molecule-poster"
      viewBox="-1 -1 2 2"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="hero-poster-glow">
          <stop offset="0" stopColor="#3fa9f5" stopOpacity="0.32" />
          <stop offset="1" stopColor="#3fa9f5" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="hero-poster-ink"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="-1"
          x2="0.4"
          y2="1"
        >
          <stop offset="0" stopColor="#8ad8ff" />
          <stop offset="0.55" stopColor="#3fa9f5" />
          <stop offset="1" stopColor="#8b7cf8" />
        </linearGradient>
      </defs>
      <circle r="0.98" fill="url(#hero-poster-glow)" />
      <g
        fill="none"
        stroke="url(#hero-poster-ink)"
        strokeWidth="0.05"
        strokeLinejoin="round"
      >
        <polygon points={corners.map(point).join(' ')} />
        <path d={spokes.map((corner) => `M0 0L${point(corner)}`).join('')} />
      </g>
      <g fill="url(#hero-poster-ink)">
        {[[0, 0] as const, ...corners].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="0.115" />
        ))}
      </g>
    </svg>
  );
}

export function HeroMolecule() {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let active = true;
    let scene: { dispose(): void } | null = null;
    // Load the renderer after hydration so it never delays the page.
    import('./molecule/scene')
      .then(({ createMoleculeScene }) => {
        if (!active || !canvas.current || !frame.current) return;
        scene = createMoleculeScene(canvas.current, frame.current, {
          onReady: () => active && setLive(true),
          onFail: () => active && setLive(false),
        });
      })
      .catch((error: unknown) => {
        console.error('Could not load the hero scene', error);
      });
    return () => {
      active = false;
      scene?.dispose();
    };
  }, []);

  return (
    <div
      ref={frame}
      className="hero-molecule"
      data-live={live || undefined}
      aria-hidden="true"
    >
      <Poster />
      <canvas ref={canvas} className="hero-molecule-canvas" />
      <p className="hero-molecule-hint">
        <span className="hint-pointer">
          Drag to rotate · click an atom to start a reaction
        </span>
        <span className="hint-touch">Tap an atom to start a reaction</span>
      </p>
    </div>
  );
}
