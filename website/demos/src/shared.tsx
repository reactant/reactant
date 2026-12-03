import { action, injectable, state, useConnector, ViewModule } from 'reactant';
import { createSharedApp, delegate } from 'reactant-share';
import { useState, type ReactNode } from 'react';

@injectable({ name: 'sharedCounter' })
class SharedCounter {
  @state count = 0;

  @action
  increase() {
    this.count += 1;
  }
}

@injectable()
class SharedCounterView extends ViewModule {
  constructor(public counter: SharedCounter) {
    super();
  }

  component() {
    const count = useConnector(() => this.counter.count);
    const [pending, setPending] = useState(false);
    const [failed, setFailed] = useState(false);

    const increase = async () => {
      setPending(true);
      setFailed(false);
      try {
        await delegate(this.counter, 'increase', []);
      } catch {
        setFailed(true);
      } finally {
        setPending(false);
      }
    };

    return (
      <div className="counter-demo">
        <div className="counter-readout">
          <span className="runtime-label" id="shared-value-label">
            Shared count
          </span>
          <output aria-labelledby="shared-value-label">{count}</output>
        </div>
        <div className="runtime-controls">
          <button
            type="button"
            className="runtime-primary"
            onClick={increase}
            disabled={pending}
          >
            Increase shared count
          </button>
        </div>
        <p className="runtime-snapshot" role="status">
          {failed
            ? 'Could not reach the shared app. Try again.'
            : 'SharedTab · same browser'}
        </p>
      </div>
    );
  }
}

async function start() {
  const app = await createSharedApp({
    main: SharedCounterView,
    render: (view) => view,
    share: {
      name: 'reactant-docs-shared-counter',
      type: 'SharedTab',
      forcedSyncClient: true,
    },
  });
  try {
    return await app.bootstrap();
  } catch (error) {
    app.destroy();
    throw error;
  }
}

// SharedTab holds its server lock until the document closes. Reuse the app
// across client navigation and let each live example mount its own view.
let sharedView: ReturnType<typeof start> | undefined;

export async function mount(render: (node: ReactNode) => void) {
  if (!navigator.locks || !globalThis.BroadcastChannel) {
    render(
      <p role="status">
        This browser does not support the APIs required for SharedTab.
      </p>
    );
    return;
  }
  sharedView ??= start();
  render(await sharedView);
}
