import { createTreeshakingConfig } from './vite.base.ts';

export default createTreeshakingConfig(
  './src/reactant-router.ts',
  './dist/reactant-router'
);
