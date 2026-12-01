import { createTreeshakingConfig } from './vite.base.ts';

export default createTreeshakingConfig(
  './src/reactant-module.ts',
  './dist/reactant-module'
);
