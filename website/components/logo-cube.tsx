import type { CSSProperties } from 'react';
import './logo-cube.css';

const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
const corners = [-1, 1].flatMap((x) =>
  [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z] as const))
);

/**
 * The logo as a glass cube. It spins about the vertical axis, then rests
 * in the corner-on pose where its outline and near edges form the logo.
 */
export function LogoCube({ className }: { className?: string }) {
  return (
    <div className={`logo-cube ${className ?? ''}`} aria-hidden="true">
      <div className="logo-cube-body">
        {faces.map((face) => (
          <span className="logo-cube-face" data-face={face} key={face} />
        ))}
        {corners.map(([x, y, z]) => (
          <span
            className="logo-cube-atom"
            key={`${x}${y}${z}`}
            style={{ '--x': x, '--y': y, '--z': z } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
