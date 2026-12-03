import {
  action,
  createApp,
  injectable,
  state,
  useConnector,
  ViewModule,
} from 'reactant';
import type { ReactNode } from 'react';

@injectable({ name: 'counter' })
class Counter {
  @state count = 0;

  @action
  add(step: number) {
    this.count += step;
  }

  @action
  reset() {
    this.count = 0;
  }
}

@injectable()
class CounterView extends ViewModule {
  constructor(public counter: Counter) {
    super();
  }

  component() {
    const count = useConnector(() => this.counter.count);
    return (
      <div className="counter-demo">
        <div className="counter-readout">
          <span className="runtime-label" id="counter-value-label">
            Counter
          </span>
          <output aria-labelledby="counter-value-label">{count}</output>
        </div>
        <div
          className="runtime-controls"
          aria-label="Counter controls"
          role="group"
        >
          <button
            type="button"
            aria-label="Decrease count"
            onClick={() => this.counter.add(-1)}
          >
            −
          </button>
          <button
            type="button"
            className="runtime-primary"
            aria-label="Increase count"
            onClick={() => this.counter.add(1)}
          >
            +
          </button>
          <button
            type="button"
            className="runtime-clear"
            onClick={() => this.counter.reset()}
          >
            Reset
          </button>
        </div>
        <code className="runtime-snapshot">
          state <span>{`{ count: ${count} }`}</span>
        </code>
      </div>
    );
  }
}

export function mount(render: (node: ReactNode) => void) {
  const app = createApp({ main: CounterView, render });
  app.bootstrap();
  return () => app.destroy();
}
