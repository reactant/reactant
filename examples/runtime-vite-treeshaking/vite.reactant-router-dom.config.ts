import { createTreeshakingConfig } from './vite.base.ts';

export default createTreeshakingConfig(
  './src/reactant-router-dom.ts',
  './dist/reactant-router-dom'
);
