import { ArrowRight, Code2 } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { LogoMark } from '@/components/logo-mark';
import './architecture.css';

interface Layer {
  id: string;
  name: string;
  code: string;
  copy: string;
  url: string;
  plate: ReactNode;
}

const layers: Layer[] = [
  {
    id: 'view',
    name: 'View',
    code: 'component()',
    copy: 'A React component reads state with useConnector and calls module methods.',
    url: '/docs/basic-tutorial/component',
    plate: (
      <div className="arch-ui">
        <span className="arch-ui-bar">
          <i />
          <i />
          <i />
        </span>
        <span className="arch-ui-label">Order total</span>
        <b className="arch-ui-value">$48</b>
        <span className="arch-ui-buttons">
          <i />
          <i data-primary="" />
        </span>
      </div>
    ),
  },
  {
    id: 'module',
    name: 'ViewModule',
    code: 'extends ViewModule',
    copy: 'Declares the services a screen needs and pairs them with its component.',
    url: '/docs/basic-tutorial/view-module',
    plate: (
      <div className="arch-row">
        <span className="arch-chip">
          <Code2 />
          component
        </span>
        <i className="arch-link" />
        <span className="arch-chip" data-accent="">
          <LogoMark />
          CartView
        </span>
      </div>
    ),
  },
  {
    id: 'service',
    name: 'Services',
    code: '@injectable()',
    copy: 'Plain classes own @state and @action and receive their dependencies.',
    url: '/docs/getting-started/concepts#service-module',
    plate: (
      <div className="arch-row">
        <span className="arch-node" data-accent="">
          <b>Cart</b>
          <code>@state quantity</code>
        </span>
        <i className="arch-link" />
        <span className="arch-node">
          <b>Pricing</b>
          <code>unitPrice</code>
        </span>
      </div>
    ),
  },
  {
    id: 'store',
    name: 'Store and plugins',
    code: 'createApp()',
    copy: 'Builds the Redux store, applies each action immutably, and lets plugins add middleware and context.',
    url: '/docs/getting-started/concepts#plugin-module',
    plate: (
      <div className="arch-store">
        <code>{'{ cart: { quantity: 2 } }'}</code>
        <span>
          <i>router</i>
          <i>storage</i>
          <i>middleware</i>
        </span>
      </div>
    ),
  },
];

export function Architecture() {
  return (
    <section className="home-section" aria-labelledby="arch-title">
      <div className="page-width arch-grid">
        <header className="section-heading arch-heading" data-reveal="">
          <p className="section-eyebrow">Architecture</p>
          <h2 id="arch-title">
            Every layer has <span className="text-gradient">one job</span>
          </h2>
          <p>
            Views stay thin, services own the logic, and one store applies every
            change. Each layer depends only on the layers below it.
          </p>
        </header>

        <div className="arch-scene" data-reveal="" aria-hidden="true">
          <div className="arch-stack">
            <div className="arch-floor" />
            {layers.map(({ id, name, plate }, i) => (
              <div
                className="arch-plate"
                data-layer={id}
                key={id}
                style={{ '--i': layers.length - 1 - i } as CSSProperties}
              >
                {plate}
                <span className="arch-plate-label">{name}</span>
              </div>
            ))}
            <span className="arch-beam" data-flow="down">
              <i />
              <i />
            </span>
            <span className="arch-beam" data-flow="up">
              <i />
              <i />
            </span>
          </div>
        </div>

        <div className="arch-list" data-reveal="">
          <ol>
            {layers.map(({ id, name, code, copy, url }, i) => (
              <li key={id}>
                <Link className="arch-layer" data-layer={id} href={url}>
                  <span className="arch-layer-index">0{i + 1}</span>
                  <span className="arch-layer-body">
                    <span className="arch-layer-title">
                      <b>{name}</b>
                      <code>{code}</code>
                    </span>
                    <span>{copy}</span>
                  </span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
          <p className="arch-legend">
            <span>
              <i data-flow="down" />
              Actions travel down
            </span>
            <span>
              <i data-flow="up" />
              State flows back up
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
