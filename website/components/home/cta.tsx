import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { GitHubIcon } from '@/components/github-icon';
import { InstallCommand } from '@/components/install-command';
import { LogoCube } from '@/components/logo-cube';
import { repository } from '@/lib/site';
import './cta.css';

export function CallToAction() {
  return (
    <section className="home-section cta" aria-labelledby="cta-title">
      <div className="page-width">
        <div className="cta-card" data-reveal="">
          <div className="cta-copy">
            <p className="section-eyebrow">Get started</p>
            <h2 id="cta-title">
              Build your next app{' '}
              <span className="text-gradient">with Reactant</span>
            </h2>
            <p>
              Create a Vite project with the CLI, in TypeScript by default, or
              add Reactant to an existing React 18 app.
            </p>
            <InstallCommand />
            <div className="cta-actions">
              <Link
                className="site-button"
                href="/docs/getting-started/installation"
              >
                Read the docs
                <ArrowRight aria-hidden="true" />
              </Link>
              <a className="site-button site-button-ghost" href={repository}>
                <GitHubIcon />
                Star on GitHub
              </a>
              <Link className="cta-link" href="/docs/tooling/cli">
                All CLI options
              </Link>
            </div>
          </div>
          <LogoCube className="cta-cube" />
        </div>
      </div>
    </section>
  );
}
