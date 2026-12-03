import { createRoot } from 'react-dom/client';
import type { ReactNode } from 'react';

type Dispose = () => void;
type Demo = {
  mount(
    render: (node: ReactNode) => void
  ): Dispose | void | Promise<Dispose | void>;
};

const demos: Record<'counter' | 'cart' | 'shared', () => Promise<Demo>> = {
  counter: () => import('./counter'),
  cart: () => import('./cart'),
  shared: () => import('./shared'),
};

class ReactantExample extends HTMLElement {
  private dispose?: () => void;

  connectedCallback() {
    const name = this.dataset.demo as keyof typeof demos;
    if (!Object.hasOwn(demos, name)) return;

    const surface = document.createElement('div');
    this.append(surface);
    const root = createRoot(surface);
    let disconnected = false;
    let destroy: (() => void) | undefined;
    const render = (node: ReactNode) => {
      if (!disconnected) root.render(node);
    };

    this.dispose = () => {
      disconnected = true;
      try {
        destroy?.();
      } finally {
        // This element is removed during the documentation site's React commit.
        queueMicrotask(() => {
          try {
            root.unmount();
          } finally {
            surface.remove();
          }
        });
      }
    };

    void demos[name]()
      .then(({ mount }) => {
        if (!disconnected) return mount(render);
      })
      .then((cleanup) => {
        if (disconnected) {
          cleanup?.();
          return;
        }
        destroy = cleanup ?? undefined;
        this.dataset.ready = '';
      })
      .catch((error: unknown) => {
        if (disconnected) return;
        console.error('Could not start the Reactant example', error);
        this.dataset.ready = '';
        render(<p role="status">This example could not start in this tab.</p>);
      });
  }

  disconnectedCallback() {
    const dispose = this.dispose;
    this.dispose = undefined;
    delete this.dataset.ready;
    dispose?.();
  }
}

if (!customElements.get('reactant-example')) {
  customElements.define('reactant-example', ReactantExample);
}
