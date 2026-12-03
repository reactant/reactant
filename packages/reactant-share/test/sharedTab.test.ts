import { injectable, state, ViewModule } from 'reactant';
import {
  createSharedApp,
  mockPairTransports,
  PortDetector,
} from 'reactant-share';

@injectable({ name: 'counter' })
class Counter extends ViewModule {
  @state
  count = 0;

  component() {
    return null;
  }
}

const request = vi
  .fn<(name: string, onLock: () => Promise<void>) => Promise<void>>()
  .mockResolvedValue(undefined);

beforeEach(() => {
  request.mockClear();
  vi.stubGlobal('navigator', {
    userAgent: navigator.userAgent,
    locks: { request },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('waits for server election when the client probe rejects', async () => {
  const [server, client] = mockPairTransports();
  const probe = vi.spyOn(client, 'emit').mockRejectedValueOnce(new Error());
  const startup = createSharedApp({
    main: Counter,
    render: () => {},
    share: {
      name: 'counter',
      type: 'SharedTab',
      transports: { server, client },
    },
  });
  void startup.catch(() => {});

  await vi.waitFor(() => expect(probe).toHaveBeenCalledOnce());
  const [name, onLock] = request.mock.calls[0];
  expect(name).toBe('reactant-share-app-lock:counter');
  void onLock();

  expect((await startup).container.get(PortDetector).isServer).toBe(true);
});

test('does not start a server after client construction fails', async () => {
  const [server, client] = mockPairTransports();
  const failure = new Error('Client setup failed');
  vi.spyOn(client, 'emit').mockResolvedValueOnce(true);

  @injectable({ name: 'failing-counter' })
  class FailingCounter extends Counter {
    constructor() {
      super();
      throw failure;
    }
  }

  const startup = createSharedApp({
    main: FailingCounter,
    render: () => {},
    share: {
      name: 'counter',
      type: 'SharedTab',
      transports: { server, client },
    },
  });

  expect(await startup.catch((error: unknown) => error)).toBe(failure);
  const [, onLock] = request.mock.calls[0];
  await expect(onLock()).resolves.toBeUndefined();
});
