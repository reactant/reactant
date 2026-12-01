import { createTreeshakingConfig } from './vite.base.ts';

export default createTreeshakingConfig(
  './src/reactant-web.ts',
  './dist/reactant-web'
);
