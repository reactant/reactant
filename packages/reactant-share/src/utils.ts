export const createId = () => Math.random().toString(36).slice(2);

// @ts-ignore
export const isSharedWorker = !!globalThis.SharedWorkerGlobalScope;
