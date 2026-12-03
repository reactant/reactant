import { ArrowRight, ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { CodeWindow } from '@/components/code-window';
import { CommandPill } from '@/components/command-pill';
import type { DemoName } from '@/components/demo';
import { ExamplePanel } from '@/components/example-panel';
import { GitHubIcon } from '@/components/github-icon';
import { repository } from '@/lib/site';
import './examples.css';

export const metadata: Metadata = {
  title: 'Live examples',
  description:
    'Run Reactant examples using state and actions, dependency injection, and cross-tab state synchronization.',
};

const source = `${repository}/tree/master/website/demos/src`;

const examples: {
  id: string;
  demo: DemoName;
  title: string;
  topic: string;
  description: ReactNode;
  concepts: string[];
}[] = [
  {
    id: 'counter',
    demo: 'counter',
    title: 'Counter',
    topic: 'State and actions',
    description: (
      <>
        Run an action and watch the view read the new state with{' '}
        <code>useConnector</code>.
      </>
    ),
    concepts: ['@state', '@action', 'useConnector'],
  },
  {
    id: 'computed-cart',
    demo: 'cart',
    title: 'Computed cart',
    topic: 'Dependency injection',
    description:
      'Change the quantity and watch the total derive from state and an injected pricing service.',
    concepts: ['@computed', 'constructor injection'],
  },
  {
    id: 'shared-counter',
    demo: 'shared',
    title: 'Cross-tab counter',
    topic: 'Reactant Share',
    description:
      'Open a second tab in the same browser and increase the count in either tab. Reactant Share synchronizes the state.',
    concepts: ['createSharedApp', 'SharedTab', 'delegate'],
  },
];

const number = (index: number) => String(index + 1).padStart(2, '0');

export default function Examples() {
  return (
    <div className="page-width inner-page examples-page">
      <header className="examples-heading">
        <p className="section-eyebrow">Examples</p>
        <h1>
          Live <span className="text-gradient">examples</span>
        </h1>
        <p>
          Run Reactant modules in your browser and see how changes reach the
          view.
        </p>
        <nav className="example-chips" aria-label="Examples">
          {examples.map(({ id, title }, index) => (
            <a href={`#${id}`} key={id}>
              <span aria-hidden="true">{number(index)}</span>
              {title}
            </a>
          ))}
        </nav>
      </header>

      {examples.map(
        ({ id, demo, title, topic, description, concepts }, index) => (
          <section
            className="example-section"
            id={id}
            aria-labelledby={`${id}-title`}
            key={id}
          >
            <div className="example-intro">
              <div>
                <p className="section-eyebrow">
                  {number(index)} · {topic}
                </p>
                <h2 id={`${id}-title`}>{title}</h2>
                <p>{description}</p>
                <ul className="example-concepts" aria-label="Concepts">
                  {concepts.map((concept) => (
                    <li key={concept}>{concept}</li>
                  ))}
                </ul>
              </div>
              <div className="example-actions">
                {demo === 'shared' && (
                  <Link
                    href="/examples#shared-counter"
                    target="_blank"
                    rel="noopener"
                    className="site-button"
                  >
                    Open a second tab
                    <ExternalLink aria-hidden="true" />
                  </Link>
                )}
                <a
                  className="site-button site-button-ghost"
                  href={`${source}/${demo}.tsx`}
                >
                  <GitHubIcon />
                  View source
                </a>
              </div>
            </div>
            <CodeWindow title={`demos/src/${demo}.tsx`}>
              <ExamplePanel name={demo} />
            </CodeWindow>
          </section>
        )
      )}

      <aside className="examples-next" aria-labelledby="examples-next-title">
        <div>
          <h2 id="examples-next-title">Run it locally</h2>
          <p>
            Create an app with the CLI, then build the counter yourself in the
            tutorial.
          </p>
        </div>
        <CommandPill command="pnpm dlx reactant-cli init my-app" />
        <Link
          className="site-button site-button-ghost"
          href="/docs/basic-tutorial/state-action"
        >
          Start the tutorial
          <ArrowRight aria-hidden="true" />
        </Link>
      </aside>
    </div>
  );
}
