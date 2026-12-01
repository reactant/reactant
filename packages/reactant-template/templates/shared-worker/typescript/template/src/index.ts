import { render } from 'reactant-web';
import { createSharedApp } from 'reactant-share';
import { AppView } from './app.view';

createSharedApp({
  modules: [],
  main: AppView,
  render,
  share: {
    name: 'SharedWorkerApp',
    port: 'client',
    type: 'SharedWorker',
    worker:
      typeof SharedWorker === 'undefined'
        ? undefined
        : new SharedWorker(new URL('./worker.ts', import.meta.url), {
            type: 'module',
          }),
  },
}).then((app) => {
  app.bootstrap(document.getElementById('app'));
});
