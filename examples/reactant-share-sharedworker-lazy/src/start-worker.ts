export const worker =
  typeof SharedWorker === 'undefined'
    ? undefined
    : new SharedWorker(new URL('./worker.ts', import.meta.url), {
        type: 'module',
      });
