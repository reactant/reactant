import { createTreeshakingConfig } from './vite.base.ts';

export default createTreeshakingConfig(
  './src/reactant-model.ts',
  './dist/reactant-model'
);
