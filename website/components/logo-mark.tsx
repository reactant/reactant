/** The logo's hexagon corners in a -1..1 box, flat side up. */
const RADIUS = 0.705;
// Rounded so the server and the browser render identical attributes.
const round = (value: number) => Math.round(value * 1e4) / 1e4;

export const logoCorners = Array.from({ length: 6 }, (_, i) => {
  const angle = (i * Math.PI) / 3;
  return [
    round(RADIUS * Math.cos(angle)),
    round(-RADIUS * Math.sin(angle)),
  ] as const;
});
export const logoSpokes = [logoCorners[0], logoCorners[2], logoCorners[4]];
export const logoPoint = ([x, y]: readonly [number, number]) => `${x} ${y}`;

/** The logo drawn in the current text color. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-1 -1 2 2" aria-hidden="true">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="0.07"
        strokeLinejoin="round"
      >
        <polygon points={logoCorners.map(logoPoint).join(' ')} />
        <path
          d={logoSpokes.map((corner) => `M0 0L${logoPoint(corner)}`).join('')}
        />
      </g>
      <g fill="currentColor">
        {[[0, 0] as const, ...logoCorners].map(([x, y]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r="0.13" />
        ))}
      </g>
    </svg>
  );
}
