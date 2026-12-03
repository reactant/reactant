import { highlight } from 'fumadocs-core/highlight';
import {
  ArrowRight,
  Blocks,
  Component,
  FlaskConical,
  Layers3,
  Monitor,
  MonitorSmartphone,
  Network,
  Plug,
  Server,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { LogoMark } from '@/components/logo-mark';
import { Tilt } from '@/components/tilt';
import './features.css';

function DependencyGraph() {
  const modules = [
    ['ViewModule', 'CartView'],
    ['@injectable', 'Cart'],
    ['@injectable', 'Pricing'],
  ];
  return (
    <div className="viz-di">
      <div className="viz-di-row">
        {modules.map(([kind, name], i) => (
          <div className="viz-di-step" key={name}>
            {i > 0 && <span className="viz-di-link" />}
            <div className="viz-node" data-core={i === 1 || undefined}>
              <span>{kind}</span>
              <b>{name}</b>
            </div>
          </div>
        ))}
      </div>
      <code className="viz-caption">
        constructor(<em>public</em> pricing: Pricing) {'{}'}
      </code>
    </div>
  );
}

function StateSnapshots() {
  return (
    <div className="viz-state">
      <code className="viz-caption">
        <em>@action</em> add() {'{'} this.count += 1 {'}'}
      </code>
      <div className="viz-state-row">
        <div className="viz-snapshot">
          <span>before</span>
          <code>{'{ count: 0 }'}</code>
        </div>
        <ArrowRight aria-hidden="true" />
        <div className="viz-snapshot" data-next="">
          <span>after</span>
          <code>{'{ count: 1 }'}</code>
        </div>
      </div>
    </div>
  );
}

function SelectiveRender() {
  return (
    <div className="viz-select">
      <code className="viz-caption">
        useConnector(() =&gt; this.cart.total)
      </code>
      <ul>
        <li data-hit="">
          <span>quantity 1 → 2</span>
          <span>total 24 → 48</span>
          <b>render</b>
        </li>
        <li>
          <span>other state changes</span>
          <span>total 48</span>
          <b>skip</b>
        </li>
      </ul>
    </div>
  );
}

/** Rows of the 256×136 share diagram, in its own pixels. */
const tabRows = [20, 68, 116];

function SharedHub() {
  return (
    <div className="viz-share">
      <svg className="viz-wires" viewBox="0 0 256 136">
        {tabRows.map((y) => {
          const wire = `M178 68C136 68 138 ${y} 96 ${y}`;
          return (
            <g key={y}>
              <path d={wire} />
              <path className="viz-wire-pulse" d={wire} pathLength={100} />
            </g>
          );
        })}
      </svg>
      {tabRows.map((y, i) => (
        <div
          className="viz-share-tab"
          key={y}
          style={{ top: `${(y - 14) / 16}rem` }}
        >
          <i />
          <span>Tab {i + 1}</span>
          <b>3</b>
        </div>
      ))}
      <div className="viz-share-hub">
        <span className="viz-share-core">
          <LogoMark />
        </span>
        <span>SharedWorker</span>
      </div>
    </div>
  );
}

/** Corners of the 256×136 plugin diagram, in its own pixels. */
const plugins = [
  ['Router', 40, 22],
  ['Storage', 216, 22],
  ['Last action', 40, 114],
  ['Middleware', 216, 114],
] as const;

function PluginSocket() {
  return (
    <div className="viz-plugins">
      <svg className="viz-wires" viewBox="0 0 256 136">
        {plugins.map(([name, x, y]) => (
          <path className="viz-wire-flow" d={`M${x} ${y}L128 68`} key={name} />
        ))}
      </svg>
      {plugins.map(([name, x, y]) => (
        <span
          data-side={x < 128 ? 'left' : 'right'}
          data-row={y < 68 ? 'top' : 'bottom'}
          key={name}
        >
          {name}
        </span>
      ))}
      <b>PluginModule</b>
    </div>
  );
}

const testSource = `const { instance } = testBed({
  main: Cart,
  modules: [
    { provide: Pricing, useValue: { unitPrice: 10 } },
  ],
});

expect(instance.total).toBe(10);`;

async function TestBedSnippet() {
  const code = await highlight(testSource, {
    lang: 'ts',
    theme: 'github-dark-dimmed',
  });
  return (
    <div className="viz-test">
      {code}
      <span className="viz-test-pass">
        <i /> 1 passed
      </span>
    </div>
  );
}

function Platforms() {
  const targets: [LucideIcon, string, string][] = [
    [Monitor, 'Web', 'reactant-web'],
    [Smartphone, 'Native', 'reactant-native'],
    [Server, 'SSR', 'reactant-ssr'],
  ];
  return (
    <ul className="viz-platforms">
      {targets.map(([Icon, name, pkg]) => (
        <li key={name}>
          <Icon aria-hidden="true" />
          <b>{name}</b>
          <code>{pkg}</code>
        </li>
      ))}
    </ul>
  );
}

interface Feature {
  icon: LucideIcon;
  title: string;
  copy: string;
  url: string;
  span?: 1 | 2;
  visual: ReactNode;
}

const features: Feature[] = [
  {
    icon: Blocks,
    title: 'Compose modules with dependency injection',
    copy: 'Declare what a module needs in its constructor. Reactant builds the graph, and tests can replace any piece of it.',
    url: '/docs/advanced-guides/di',
    span: 2,
    visual: <DependencyGraph />,
  },
  {
    icon: Layers3,
    title: 'Mutable syntax, immutable state',
    copy: 'Update state with plain assignments inside an @action. Redux and Mutative turn them into immutable updates.',
    url: '/docs/basic-tutorial/state-action',
    visual: <StateSnapshots />,
  },
  {
    icon: Component,
    title: 'Views render what they read',
    copy: 'useConnector subscribes a view to the values it selects, so unrelated changes leave it alone.',
    url: '/docs/basic-tutorial/view-module',
    visual: <SelectiveRender />,
  },
  {
    icon: Network,
    title: 'Share across tabs and workers',
    copy: 'Run one app instance in a SharedWorker or a tab, and keep every window in sync with Reactant Share.',
    url: '/docs/shared-app',
    visual: <SharedHub />,
  },
  {
    icon: Plug,
    title: 'Plug in what you need',
    copy: 'Routing, persistence, and Redux middleware arrive as plugin modules that use the same injection.',
    url: '/docs/advanced-guides/pluggable',
    visual: <PluginSocket />,
  },
  {
    icon: FlaskConical,
    title: 'Test any module in isolation',
    copy: 'testBed creates the app without rendering, and lets you provide a stand-in for any dependency.',
    url: '/docs/api/reactant/modules/testBed',
    span: 2,
    visual: <TestBedSnippet />,
  },
  {
    icon: MonitorSmartphone,
    title: 'One model, every platform',
    copy: 'Render the same modules on the web, in React Native, or on the server.',
    url: '/docs/getting-started/react-native-cli',
    visual: <Platforms />,
  },
];

/** Stagger the cards of each row by their column. */
const revealDelays = (() => {
  let column = 0;
  return features.map(({ span = 1 }) => {
    const delay = column * 90;
    column = (column + span) % 3;
    return delay;
  });
})();

export function Features() {
  return (
    <section className="home-section" aria-labelledby="features-title">
      <div className="page-width">
        <header className="section-heading" data-reveal="">
          <p className="section-eyebrow">Inside a Reactant app</p>
          <h2 id="features-title">
            An application layer{' '}
            <span className="text-gradient">for React</span>
          </h2>
          <p>
            Modules hold state and behavior, dependency injection wires them
            together, and views stay small enough to read at a glance.
          </p>
        </header>
        <Tilt className="bento">
          {features.map(
            ({ icon: Icon, title, copy, url, span = 1, visual }, i) => (
              <Link
                className="bento-card"
                data-span={span}
                data-tilt=""
                data-reveal=""
                href={url}
                key={title}
                style={
                  {
                    '--reveal-delay': `${revealDelays[i]}ms`,
                  } as CSSProperties
                }
              >
                <div className="bento-visual" aria-hidden="true">
                  {visual}
                </div>
                <div className="bento-copy">
                  <h3>
                    <Icon aria-hidden="true" />
                    {title}
                  </h3>
                  <p>{copy}</p>
                </div>
                <ArrowRight className="bento-arrow" aria-hidden="true" />
              </Link>
            )
          )}
        </Tilt>
      </div>
    </section>
  );
}
