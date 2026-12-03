import React from 'react';
import { act } from '../../../scripts/vitest/act';

import {
  ViewModule,
  createApp,
  injectable,
  useConnector,
  action,
  computed,
  autobind,
  state,
  subscribe,
} from 'reactant';
import { render, unmountComponentAtNode } from 'reactant-web';
import { Storage, StorageOptions, IStorageOptions } from 'reactant-storage';

class MemoryStorage {
  constructor(public data: Record<string, any> = {}) {}

  getItem(key: string): Promise<string> {
    return new Promise((resolve) => {
      resolve(this.data[key]);
    });
  }

  setItem(key: string, item: string) {
    return new Promise((resolve) => {
      this.data[key] = item;
      resolve(undefined);
    });
  }

  removeItem(key: string) {
    return new Promise((resolve) => {
      delete this.data[key];
      resolve(undefined);
    });
  }
}

const isProduction = process.env.NODE_ENV === 'production';

const expectStorageValidationError = (
  callback: () => void,
  message: string
) => {
  if (isProduction) {
    expect(callback).not.toThrow();
  } else {
    expect(callback).toThrow(message);
  }
};

let container: Element;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
});

afterEach(() => {
  unmountComponentAtNode(container);
  container.remove();
});

describe('base API', () => {
  test('base persistence module', async () => {
    @injectable({
      name: 'bar',
    })
    class Bar {
      arrRehydrated: (boolean | undefined)[] = [];

      constructor(public storage: Storage) {
        this.storage.setStorage(this, {
          whitelist: ['test'],
        });
        subscribe(this, () => {
          const rehydrated = this.storage.getRehydrated(this);
          this.arrRehydrated.push(rehydrated);
        });
      }

      @state
      test = 'test';
    }

    @injectable({
      name: 'count',
    })
    class Count {
      constructor(public storage: Storage) {
        this.storage.setStorage(this, {
          blacklist: ['num'],
        });
      }

      @state
      num = 0;

      @state
      num1 = 0;

      @autobind
      @action
      increase() {
        this.num += 1;
      }
    }

    @injectable()
    class DashboardView extends ViewModule {
      constructor(public count: Count) {
        super();
      }

      @computed((that: DashboardView) => [that.count.num])
      get num() {
        return this.count.num + 1;
      }

      getData = () => ({
        num: this.num,
        increase: this.count.increase,
      });

      component() {
        const data = useConnector(this.getData);
        return (
          <div onClick={data.increase} id="increase">
            {data.num}
          </div>
        );
      }
    }

    @injectable()
    class AppView extends ViewModule {
      constructor(
        public bar: Bar,
        public dashboardView: DashboardView
      ) {
        super();
      }

      component() {
        return <this.dashboardView.component />;
      }
    }

    const storage = new MemoryStorage();
    const app = createApp({
      modules: [
        {
          provide: StorageOptions,
          useValue: {
            storage,
          } as IStorageOptions,
        },
      ],
      main: AppView,
      render,
    });
    act(() => {
      app.bootstrap(container);
    });
    await act(async () => {
      await new Promise<void>((resolve) => {
        app.container.get(Storage).onRehydrated(resolve);
      });
    });
    expect(
      app.instance.bar.arrRehydrated.filter((i) => i === false).length
    ).toBe(1);
    expect(app.instance.bar.arrRehydrated.slice(-1)[0]).toBe(true);
    await vi.waitFor(() => {
      expect(container.querySelector('#increase')?.textContent).toBe('1');
    });
    act(() => {
      container
        .querySelector('#increase')!
        .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    await vi.waitFor(() => {
      expect(container.querySelector('#increase')?.textContent).toBe('2');
    });
    expect(app.store?.getState()).toEqual({
      bar: { test: 'test', _persist: { version: -1, rehydrated: true } },
      count: { num: 1, num1: 0, _persist: { version: -1, rehydrated: true } },
      _persist: { version: -1, rehydrated: true },
    });
    await vi.waitFor(() => {
      expect(storage.data).toEqual({
        'persist:root':
          '{"_persist":"{\\"version\\":-1,\\"rehydrated\\":true}"}',
        'persist:bar':
          '{"test":"\\"test\\"","_persist":"{\\"version\\":-1,\\"rehydrated\\":true}"}',
        'persist:count':
          '{"num1":"0","_persist":"{\\"version\\":-1,\\"rehydrated\\":true}"}',
      });
    });
  });

  test('base persistence module without any state', async () => {
    const storage = new MemoryStorage();
    @injectable({
      name: 'AppView',
    })
    class AppView extends ViewModule {
      constructor(public storage: Storage) {
        super();
        this.storage.setStorage(this, {});
      }

      component() {
        return null;
      }
    }

    expectStorageValidationError(() => {
      createApp({
        modules: [
          {
            provide: StorageOptions,
            useValue: {
              storage,
            } as IStorageOptions,
          },
        ],
        main: AppView,
        render,
      });
    }, "Module 'AppView' is invalid for using 'setStorage', the current module does not have any global state that is decorated with '@state'.");
  });

  test('base persistence module with non-string name', async () => {
    const storage = new MemoryStorage();

    @injectable({
      name: Symbol('') as any,
    })
    class AppView extends ViewModule {
      constructor(public storage: Storage) {
        super();
        this.storage.setStorage(this, {
          whitelist: ['count'],
        });
      }

      @state
      count = 0;

      component() {
        return null;
      }
    }

    expectStorageValidationError(() => {
      createApp({
        modules: [
          {
            provide: StorageOptions,
            useValue: {
              storage,
            } as IStorageOptions,
          },
        ],
        main: AppView,
        render,
      });
    }, "Module 'AppView' is invalid for using 'setStorage', the parameter 'options.name' of the decorator '@injectable(options)' that decorates the 'AppView' module must be specified as a string.");
  });

  test('base persistence module without setting name', async () => {
    const storage = new MemoryStorage();
    @injectable()
    class AppView extends ViewModule {
      constructor(public storage: Storage) {
        super();
        this.storage.setStorage(this, {
          whitelist: ['count'],
        });
      }

      @state
      count = 0;

      component() {
        return null;
      }
    }

    expectStorageValidationError(() => {
      createApp({
        modules: [
          {
            provide: StorageOptions,
            useValue: {
              storage,
            } as IStorageOptions,
          },
        ],
        main: AppView,
        render,
      });
    }, "Module 'AppView' is invalid for using 'setStorage', the parameter 'options.name' of the decorator '@injectable(options)' that decorates the 'AppView' module must be specified as a string.");
  });

  test('base persistence all module without setting name', async () => {
    const storage = new MemoryStorage();
    @injectable()
    class AppView extends ViewModule {
      constructor() {
        super();
      }

      @state
      count = 0;

      component() {
        return null;
      }
    }

    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    createApp({
      modules: [
        Storage,
        {
          provide: StorageOptions,
          useValue: {
            storage,
            blacklist: [],
          } as IStorageOptions,
        },
      ],
      main: AppView,
      render,
    });
    if (isProduction) {
      expect(spy).not.toHaveBeenCalled();
    } else {
      expect(spy.mock.calls.slice(-1)[0][0]).toMatch(
        /For state persistence, The '@injectable\({ name }\)' in the @@reactant\/AppView\/.+ module has not been set yet\./
      );
    }
  });

  test('base persistence module with onRehydrated', async () => {
    @injectable({
      name: 'bar',
    })
    class Bar {
      promiseRehydrated = new Promise((resolve) => {
        this.storage.onRehydrated(() => {
          resolve(null);
        });
      });

      constructor(public storage: Storage) {
        this.storage.setStorage(this, {
          whitelist: ['test'],
        });
      }

      @state
      test = 'test';
    }

    @injectable({
      name: 'count',
    })
    class Count {
      constructor(public storage: Storage) {
        this.storage.setStorage(this, {
          blacklist: ['num'],
        });
      }

      @state
      num = 0;

      @state
      num1 = 0;

      @autobind
      @action
      increase() {
        this.num += 1;
      }
    }

    @injectable()
    class DashboardView extends ViewModule {
      constructor(public count: Count) {
        super();
      }

      @computed((that: DashboardView) => [that.count.num])
      get num() {
        return this.count.num + 1;
      }

      getData = () => ({
        num: this.num,
        increase: this.count.increase,
      });

      component() {
        const data = useConnector(this.getData);
        return (
          <div onClick={data.increase} id="increase">
            {data.num}
          </div>
        );
      }
    }

    @injectable()
    class AppView extends ViewModule {
      constructor(
        public bar: Bar,
        public dashboardView: DashboardView
      ) {
        super();
      }

      component() {
        return <this.dashboardView.component />;
      }
    }

    let finishReads!: () => void;
    const pendingRead = new Promise<void>((resolve) => {
      finishReads = resolve;
    });
    class AsyncMemoryStorage extends MemoryStorage {
      async getItem(key: string): Promise<string> {
        await pendingRead;
        return super.getItem(key);
      }
    }

    const storage = new AsyncMemoryStorage();
    const app = createApp({
      modules: [
        {
          provide: StorageOptions,
          useValue: {
            storage,
          } as IStorageOptions,
        },
      ],
      main: AppView,
      render,
    });
    act(() => {
      app.bootstrap(container);
    });
    expect(container.querySelector('#increase')?.textContent).toBeUndefined();
    expect(app.instance.bar.storage.rehydrated).toBe(false);
    await act(async () => {
      finishReads();
      await app.instance.bar.promiseRehydrated;
    });
    expect(app.instance.bar.storage.rehydrated).toBe(true);
    await vi.waitFor(() => {
      expect(container.querySelector('#increase')?.textContent).toBe('1');
    });
    act(() => {
      container
        .querySelector('#increase')!
        .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    await vi.waitFor(() => {
      expect(container.querySelector('#increase')?.textContent).toBe('2');
    });
    expect(app.store?.getState()).toEqual({
      bar: { test: 'test', _persist: { version: -1, rehydrated: true } },
      count: { num: 1, num1: 0, _persist: { version: -1, rehydrated: true } },
      _persist: { version: -1, rehydrated: true },
    });
    await vi.waitFor(() => {
      expect(storage.data).toEqual({
        'persist:root':
          '{"_persist":"{\\"version\\":-1,\\"rehydrated\\":true}"}',
        'persist:bar':
          '{"test":"\\"test\\"","_persist":"{\\"version\\":-1,\\"rehydrated\\":true}"}',
        'persist:count':
          '{"num1":"0","_persist":"{\\"version\\":-1,\\"rehydrated\\":true}"}',
      });
    });
  });
});

describe('check with error', () => {
  test('base persistence module with `_persist` state', async () => {
    const storage = new MemoryStorage();
    @injectable({
      name: 'AppView',
    })
    class AppView extends ViewModule {
      constructor(public storage: Storage) {
        super();
        this.storage.setStorage(this, {});
      }

      @state
      _persist = {};

      component() {
        return null;
      }
    }

    expectStorageValidationError(() => {
      createApp({
        modules: [
          {
            provide: StorageOptions,
            useValue: {
              storage,
            } as IStorageOptions,
          },
        ],
        main: AppView,
        render,
      });
    }, "Module 'AppView' is invalid for using 'setStorage', the current module should not customize the state with the key '_persist'.");
  });

  test('base persistence with `_persist` module', async () => {
    const storage = new MemoryStorage();
    @injectable({
      name: '_persist',
    })
    class AppView extends ViewModule {
      constructor(public storage: Storage) {
        super();
      }

      @state
      count = 0;

      component() {
        return null;
      }
    }

    expectStorageValidationError(() => {
      createApp({
        modules: [
          {
            provide: StorageOptions,
            useValue: {
              storage,
            } as IStorageOptions,
          },
        ],
        main: AppView,
        render,
      });
    }, "Storage module conflict with the names of other modules, make sure that no module has a name of '_persist'.");
  });
});
