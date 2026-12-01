/* eslint-disable no-shadow */
import React, { FC } from 'react';
import { unmountComponentAtNode, render } from 'reactant-web';
import { act } from '../../../scripts/vitest/act';
import {
  injectable,
  state,
  action,
  createApp,
  ViewModule,
  useConnector,
} from 'reactant';

let container: Element;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
});

afterEach(() => {
  unmountComponentAtNode(container);
  container.remove();
});

describe('useConnector', () => {
  test('selector for object map values', () => {
    const renderFn = vi.fn();

    @injectable()
    class FooView extends ViewModule {
      @state
      key = null;

      @action
      setValue(value: any) {
        this.key = value;
      }

      component() {
        const { key } = useConnector(() => ({ key: this.key }));
        renderFn(key);
        return null;
      }
    }

    const app = createApp({
      modules: [],
      main: FooView,
      render,
    });
    act(() => {
      app.bootstrap(container);
    });
    const subscribeFn = vi.fn();
    const unsubscribe = app.store?.subscribe(subscribeFn);

    const list = [
      'str',
      'string',
      'string',
      true,
      false,
      1,
      2,
      Symbol(''),
      Symbol(''),
    ];
    const expectedRenderCallList: any[] = [null];

    for (let i = 0; i < list.length; i += 1) {
      if (list[i] !== list[i - 1]) {
        expectedRenderCallList.push(list[i]);
      }
      act(() => {
        app.instance.setValue(list[i]);
      });
      expect(subscribeFn.mock.calls.length).toBe(i + 1);
      expect(renderFn.mock.calls).toEqual(
        expectedRenderCallList.map((item) => [item])
      );
    }
  });
  test('selector for primitive and null value', () => {
    const renderFn = vi.fn();

    @injectable()
    class FooView extends ViewModule {
      @state
      key = null;

      @action
      setValue(value: any) {
        this.key = value;
      }

      component() {
        const value = useConnector(() => this.key);
        renderFn(value);
        return null;
      }
    }

    const app = createApp({
      modules: [],
      main: FooView,
      render,
    });
    act(() => {
      app.bootstrap(container);
    });
    const subscribeFn = vi.fn();
    app.store?.subscribe(subscribeFn);

    const list = ['str', 'string', true, false, 1, 2, Symbol(''), Symbol('')];

    for (let i = 0; i < list.length; i += 1) {
      act(() => {
        app.instance.setValue(list[i]);
      });
      expect(subscribeFn.mock.calls.length).toBe(i + 1);
      expect(renderFn.mock.calls).toEqual(
        [null, ...list]
          .map((item) => [item])
          .filter((_, index) => index < i + 2)
      );
    }
  });

  test('selector with custom shallowEqual', () => {
    const renderFn = vi.fn();
    const checkFn = vi.fn();
    let throwError = false;

    @injectable()
    class FooView extends ViewModule {
      @state
      key: string | null = null;

      @action
      setValue(value: string) {
        this.key = value;
      }

      component() {
        const value = useConnector(
          () => this.key,
          (newValue, oldValue) => {
            checkFn();
            if (throwError) {
              throw new Error(`some error`);
            }
            return newValue === oldValue;
          }
        );
        renderFn(value);
        return null;
      }
    }

    const app = createApp({
      modules: [],
      main: {
        provide: 'FooView',
        useClass: FooView,
      },
      render,
    });
    expect(checkFn).toHaveBeenCalledTimes(0);
    expect(renderFn).toHaveBeenCalledTimes(0);
    act(() => {
      app.bootstrap(container);
    });
    throwError = true;
    expect(renderFn).toHaveBeenCalledTimes(1);
    expect(() => {
      act(() => {
        app.instance.setValue('str');
      });
    }).toThrow('some error');
    expect(checkFn).toHaveBeenCalled();
    expect(renderFn).toHaveBeenCalledTimes(1);
  });

  test('selector without store', () => {
    const renderFn = vi.fn();

    @injectable()
    class FooView extends ViewModule {
      key = null;

      setValue(value: any) {
        this.key = value;
      }

      component() {
        const value = useConnector(() => this.key);
        renderFn(value);
        return null;
      }
    }

    const app = createApp({
      modules: [],
      main: FooView,
      render,
    });
    expect(() => {
      act(() => {
        app.bootstrap(container);
      });
    }).toThrow();
  });

  test('selector with container getter', () => {
    const renderFn = vi.fn();

    @injectable()
    class FooView extends ViewModule {
      @state
      key: string | null = null;

      @action
      setValue(value: string) {
        this.key = value;
      }

      component() {
        const value = useConnector((container) => container.get(FooView).key);
        renderFn(value);
        return null;
      }
    }

    const app = createApp({
      modules: [],
      main: FooView,
      render,
    });
    expect(renderFn).toHaveBeenCalledTimes(0);
    act(() => {
      app.bootstrap(container);
    });
    expect(renderFn).toHaveBeenCalledTimes(1);
    act(() => {
      app.instance.setValue('str');
    });
    expect(renderFn).toHaveBeenCalledTimes(2);
    expect(renderFn.mock.calls).toEqual([[null], ['str']]);
  });
});
