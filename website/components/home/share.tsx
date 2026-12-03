import { ArrowRight, Cpu, Route, Send } from 'lucide-react';
import Link from 'next/link';
import { ShareScene } from './share-scene';
import './share.css';

const points = [
  {
    icon: Cpu,
    title: 'SharedWorker or SharedTab',
    copy: 'Host the server app in a SharedWorker, or let one tab host it with SharedTab.',
  },
  {
    icon: Send,
    title: 'Delegate to the server',
    copy: 'Clients call server methods with delegate() and await the result.',
  },
  {
    icon: Route,
    title: 'Routing, storage, and local state',
    copy: 'Share routes and persisted state across windows, and keep per-tab state local.',
  },
];

export function Share() {
  return (
    <section className="home-section" aria-labelledby="share-title">
      <div className="page-width">
        <header className="section-heading" data-align="center" data-reveal="">
          <p className="section-eyebrow">Reactant Share</p>
          <h2 id="share-title">
            One app, <span className="text-gradient">every tab</span>
          </h2>
          <p>
            Reactant Share runs your app once, in a SharedWorker or a host tab,
            and renders it in every window. Clients send actions to that one
            instance, and each change reaches all of them together.
          </p>
        </header>
        <ShareScene />
        <ul className="share-points" data-reveal="">
          {points.map(({ icon: Icon, title, copy }) => (
            <li key={title}>
              <Icon aria-hidden="true" />
              <b>{title}</b>
              <p>{copy}</p>
            </li>
          ))}
        </ul>
        <div className="share-actions" data-reveal="">
          <Link className="site-button" href="/docs/shared-app">
            Read the guide
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link
            className="site-button site-button-ghost"
            href="/examples#shared-counter"
          >
            Try it in two tabs
          </Link>
        </div>
      </div>
    </section>
  );
}
