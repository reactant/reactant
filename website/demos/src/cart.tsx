import {
  action,
  computed,
  createApp,
  injectable,
  state,
  useConnector,
  ViewModule,
} from 'reactant';
import type { ReactNode } from 'react';

@injectable()
class Pricing {
  unitPrice = 24;
}

@injectable({ name: 'cart' })
class Cart {
  constructor(public pricing: Pricing) {}

  @state quantity = 1;

  @computed
  get total() {
    return this.quantity * this.pricing.unitPrice;
  }

  @action
  add(step: number) {
    this.quantity = Math.max(0, this.quantity + step);
  }
}

@injectable()
class CartView extends ViewModule {
  constructor(public cart: Cart) {
    super();
  }

  component() {
    const quantity = useConnector(() => this.cart.quantity);
    const total = useConnector(() => this.cart.total);
    return (
      <div className="counter-demo">
        <div className="counter-readout">
          <span className="runtime-label" id="cart-total-label">
            Order total
          </span>
          <output aria-labelledby="cart-total-label">${total}</output>
        </div>
        <div
          className="runtime-controls"
          aria-label="Cart controls"
          role="group"
        >
          <button
            type="button"
            onClick={() => this.cart.add(-1)}
            disabled={quantity === 0}
            aria-label="Remove item"
          >
            −
          </button>
          <span className="cart-quantity">
            {quantity} {quantity === 1 ? 'item' : 'items'}
          </span>
          <button
            type="button"
            className="runtime-primary"
            onClick={() => this.cart.add(1)}
            aria-label="Add item"
          >
            +
          </button>
        </div>
        <code className="runtime-snapshot">
          total{' '}
          <span>
            {quantity} × ${this.cart.pricing.unitPrice}
          </span>
        </code>
      </div>
    );
  }
}

export function mount(render: (node: ReactNode) => void) {
  const app = createApp({ main: CartView, render });
  app.bootstrap();
  return () => app.destroy();
}
