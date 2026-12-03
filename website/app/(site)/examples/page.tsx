import type { Metadata } from 'next';
import Link from 'next/link';
import { ExamplePanel } from '@/components/example-panel';
import { repository } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Live examples',
  description:
    'Run Reactant examples using state and actions, dependency injection, and cross-tab state synchronization.',
};

const source = `${repository}/tree/master/website/demos/src`;

export default function Examples() {
  return (
    <div className="page-width inner-page examples-page">
      <header className="inner-heading">
        <h1>Live examples</h1>
        <p>
          Run Reactant modules in your browser and see how changes reach the
          view.
        </p>
      </header>

      <section
        className="example-section"
        id="counter"
        aria-labelledby="counter-title"
      >
        <div className="example-intro">
          <div>
            <h2 id="counter-title">Counter</h2>
            <p>
              Run an action and watch the view read the new state with{' '}
              <code>useConnector</code>.
            </p>
          </div>
          <a href={`${source}/counter.tsx`}>View source</a>
        </div>
        <ExamplePanel name="counter" />
      </section>

      <section
        className="example-section"
        id="computed-cart"
        aria-labelledby="cart-title"
      >
        <div className="example-intro">
          <div>
            <h2 id="cart-title">Computed cart</h2>
            <p>
              Change the quantity and watch the total derive from state and an
              injected pricing service.
            </p>
          </div>
          <a href={`${source}/cart.tsx`}>View source</a>
        </div>
        <ExamplePanel name="cart" />
      </section>

      <section
        className="example-section"
        id="shared-counter"
        aria-labelledby="shared-title"
      >
        <div className="example-intro">
          <div>
            <h2 id="shared-title">Cross-tab counter</h2>
            <p>
              Open a second tab in the same browser and increase the count in
              either tab. Reactant Share synchronizes the state.
            </p>
          </div>
          <a href={`${source}/shared.tsx`}>View source</a>
        </div>
        <Link
          href="/examples#shared-counter"
          target="_blank"
          rel="noopener"
          className="site-button shared-open"
        >
          Open second tab
        </Link>
        <ExamplePanel name="shared" />
      </section>
    </div>
  );
}
