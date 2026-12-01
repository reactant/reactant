import { createTreeshakingConfig } from './vite.base.ts';

export default createTreeshakingConfig(
  './src/reactant-last-action.ts',
  './dist/reactant-last-action'
);
