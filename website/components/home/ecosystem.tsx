import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { packageVersion } from '@/lib/packages';
import { repository } from '@/lib/site';
import './ecosystem.css';

interface Group {
  name: string;
  accent: string;
  packages: [name: string, copy: string][];
}

const groups: Group[] = [
  {
    name: 'Core',
    accent: '#3fa9f5',
    packages: [
      ['reactant', 'createApp, testBed, decorators, and hooks in one import.'],
      [
        'reactant-module',
        'The module model behind ViewModule, PluginModule, and the store.',
      ],
      ['reactant-di', 'The dependency injection container and decorators.'],
      ['reactant-model', 'Define state and actions as a plain object model.'],
      ['reactant-redux', 'Use classic Redux reducers and actions as a module.'],
    ],
  },
  {
    name: 'Renderers',
    accent: '#5fc8f2',
    packages: [
      ['reactant-web', 'Render in the browser with React DOM.'],
      ['reactant-native', 'Render on iOS and Android with React Native.'],
      ['reactant-ssr', 'Render on the server with Next.js.'],
    ],
  },
  {
    name: 'Plugins',
    accent: '#8b7cf8',
    packages: [
      ['reactant-router', 'Keep the router location in the store.'],
      ['reactant-router-dom', 'React Router DOM bindings for the router.'],
      ['reactant-storage', 'Persist module state across reloads.'],
      [
        'reactant-last-action',
        'Record the last action, which Reactant Share syncs.',
      ],
    ],
  },
  {
    name: 'Share and tooling',
    accent: '#4fd18b',
    packages: [
      ['reactant-share', 'Run one app across tabs, windows, and workers.'],
      ['reactant-cli', 'Scaffold a new Vite project from the terminal.'],
      ['reactant-template', 'The starter templates behind the CLI.'],
    ],
  },
];

const total = groups.reduce((sum, group) => sum + group.packages.length, 0);

export function Ecosystem() {
  const version = packageVersion('reactant');
  return (
    <section className="home-section" aria-labelledby="ecosystem-title">
      <div className="page-width">
        <header className="section-heading" data-reveal="">
          <p className="section-eyebrow">Ecosystem</p>
          <h2 id="ecosystem-title">
            Pick the pieces <span className="text-gradient">you need</span>
          </h2>
          <p>
            The core runs on its own. Add a renderer for your platform, then
            plugins for routing, persistence, and sharing.{' '}
            {version && (
              <>
                All {total} packages ship together, currently at{' '}
                <code className="eco-version">v{version}</code>.
              </>
            )}
          </p>
        </header>
        <div className="eco-grid">
          {groups.map(({ name, accent, packages }, i) => (
            <section
              className="eco-group"
              aria-label={name}
              data-reveal=""
              key={name}
              style={
                {
                  '--accent': accent,
                  '--reveal-delay': `${i * 80}ms`,
                } as CSSProperties
              }
            >
              <header>
                <span className="eco-hex" aria-hidden="true" />
                <h3>{name}</h3>
                <span className="eco-count">{packages.length}</span>
              </header>
              <ul>
                {packages.map(([pkg, copy]) => (
                  <li key={pkg}>
                    <a href={`${repository}/tree/master/packages/${pkg}`}>
                      <code>{pkg}</code>
                      <span>{copy}</span>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
