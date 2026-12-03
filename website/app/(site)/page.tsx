import { Blocks, BookOpen, Layers3, Network, Play } from 'lucide-react';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import Link from 'next/link';
import { ExamplePanel } from '@/components/example-panel';
import { InstallCommand } from '@/components/install-command';
import { asset } from '@/lib/site';

const features = [
  {
    icon: Blocks,
    title: 'Compose modules',
    copy: 'Use constructor injection to share services across views and substitute them in tests.',
    url: '/docs/advanced-guides/di',
  },
  {
    icon: Layers3,
    title: 'Keep state close',
    copy: 'Declare state and actions together. Connect React views to the data they actually read.',
    url: '/docs/basic-tutorial/state-action',
  },
  {
    icon: Network,
    title: 'Share across tabs',
    copy: 'Synchronize app state across browser windows or host application logic in a SharedWorker.',
    url: '/docs/shared-app',
  },
];

export default function Home() {
  return (
    <>
      <section className="hero-shell" aria-labelledby="hero-title">
        <div className="hero-art" aria-hidden="true">
          <img
            src={asset('/img/reactant-optics.jpg')}
            alt=""
            width={1400}
            height={788}
            fetchPriority="high"
          />
        </div>
        <div className="page-width hero-content">
          <header className="hero-heading">
            <h1 id="hero-title">
              Build modular
              <br />
              <span>React apps.</span>
            </h1>
            <p>
              Put state and behavior in injectable modules. Connect them to
              React views or sync them across browser tabs with Reactant Share.
            </p>
            <div className="hero-actions">
              <Link
                className="site-button hero-primary"
                href="/docs/getting-started/installation"
              >
                <BookOpen aria-hidden="true" /> Get started
              </Link>
              <Link className="site-button hero-secondary" href="/examples">
                <Play aria-hidden="true" /> Explore examples
              </Link>
            </div>
          </header>

          <Tabs items={['Counter', 'Computed cart']} className="home-examples">
            <Tab value="Counter" className="home-demo-tab">
              <ExamplePanel name="counter" />
            </Tab>
            <Tab value="Computed cart" className="home-demo-tab">
              <ExamplePanel name="cart" />
            </Tab>
          </Tabs>
        </div>
      </section>

      <section
        className="page-width feature-section"
        aria-labelledby="feature-title"
      >
        <h2 id="feature-title">Inside a Reactant app</h2>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, copy, url }) => (
            <Link className="feature-link" key={title} href={url}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="page-width install-section"
        aria-labelledby="install-title"
      >
        <div>
          <h2 id="install-title">Start a project</h2>
          <p>
            Create a Vite starter with TypeScript, or select JavaScript from the
            CLI.
          </p>
          <Link href="/docs/tooling/cli">See all starter options</Link>
        </div>
        <InstallCommand />
      </section>
    </>
  );
}
