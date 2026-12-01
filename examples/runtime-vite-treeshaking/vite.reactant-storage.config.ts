import { createTreeshakingConfig } from './vite.base.ts';

export default createTreeshakingConfig(
  './src/reactant-storage.ts',
  './dist/reactant-storage'
);
