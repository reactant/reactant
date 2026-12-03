import { ArrowRight, BookOpen, Play } from 'lucide-react';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import Link from 'next/link';
import { CodeWindow } from '@/components/code-window';
import { CommandPill } from '@/components/command-pill';
import { ExamplePanel } from '@/components/example-panel';
import { HeroMolecule } from '@/components/hero-molecule';
import { Architecture } from '@/components/home/architecture';
import { Ecosystem } from '@/components/home/ecosystem';
import { Features } from '@/components/home/features';
import { Share } from '@/components/home/share';
import { InstallCommand } from '@/components/install-command';
import { RevealOnScroll } from '@/components/reveal';

export default function Home() {
  return (
    <>
      <RevealOnScroll />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="page-width hero-grid">
          <header className="hero-copy">
            <Link className="hero-eyebrow" href="/docs/shared-app">
              <span className="hero-eyebrow-tag">Reactant Share</span>
              <span>Run one app across tabs and workers</span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <h1 id="hero-title">
              Build modular
              <br />
              <span className="text-gradient">React apps.</span>
            </h1>
            <p>
              Put state and behavior in injectable modules. Connect them to
              React views or sync them across browser tabs with Reactant Share.
            </p>
            <div className="hero-actions">
              <Link
                className="site-button"
                href="/docs/getting-started/installation"
              >
                <BookOpen aria-hidden="true" /> Get started
              </Link>
              <Link className="site-button site-button-ghost" href="/examples">
                <Play aria-hidden="true" /> Explore examples
              </Link>
            </div>
            <CommandPill command="pnpm dlx reactant-cli init my-app" />
          </header>
          <HeroMolecule />
        </div>
      </section>

      <section className="page-width showcase" aria-label="Live examples">
        <CodeWindow tabs>
          <Tabs items={['Counter', 'Computed cart']} className="home-examples">
            <Tab value="Counter" className="home-demo-tab">
              <ExamplePanel name="counter" />
            </Tab>
            <Tab value="Computed cart" className="home-demo-tab">
              <ExamplePanel name="cart" />
            </Tab>
          </Tabs>
        </CodeWindow>
      </section>

      <Features />
      <Architecture />
      <Share />
      <Ecosystem />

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
