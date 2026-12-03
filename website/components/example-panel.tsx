import { highlight } from 'fumadocs-core/highlight';
import { CodeXml, Play } from 'lucide-react';
import { LiveDemo, type DemoName } from './demo';

const examples = {
  counter: {
    file: 'counter.ts',
    code: `@injectable({ name: 'counter' })
class Counter {
  @state count = 0;

  @action
  add(step: number) {
    this.count += step;
  }
}`,
  },
  cart: {
    file: 'cart.ts',
    code: `@injectable({ name: 'cart' })
class Cart {
  constructor(public pricing: Pricing) {}

  @state quantity = 1;

  @computed
  get total() {
    return this.quantity * this.pricing.unitPrice;
  }
}`,
  },
  shared: {
    file: 'shared.ts',
    code: `const app = await createSharedApp({
  main: SharedCounterView,
  render: (view) => view,
  share: {
    name: 'reactant-docs-shared-counter',
    type: 'SharedTab',
    forcedSyncClient: true,
  },
});

await delegate(counter, 'increase', []);`,
  },
};

export async function ExamplePanel({ name }: { name: DemoName }) {
  const { file, code } = examples[name];
  const source = await highlight(code, {
    lang: 'ts',
    theme: 'github-dark-dimmed',
  });
  return (
    <div className="example-panel">
      <figure className="example-source">
        <figcaption className="example-label">
          <CodeXml aria-hidden="true" /> {file}
        </figcaption>
        {source}
      </figure>
      <div className="example-preview">
        <div className="example-label">
          <Play aria-hidden="true" /> Live preview
          <span className="example-label-hint">Reactant + React 18</span>
        </div>
        <div className="example-preview-body">
          <LiveDemo name={name} />
        </div>
      </div>
    </div>
  );
}
