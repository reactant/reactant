import { createTreeshakingConfig } from './vite.base.ts';

export default createTreeshakingConfig(
  './src/reactant-redux.ts',
  './dist/reactant-redux'
);
