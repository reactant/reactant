import { spawnSync } from 'node:child_process';
import { transformFile } from '@swc/core';

const { code } = await transformFile('packages/reactant/test/performance.tsx', {
  jsc: {
    parser: { syntax: 'typescript', tsx: true, decorators: true },
    target: 'es2021',
    transform: {
      legacyDecorator: true,
      decoratorMetadata: true,
      useDefineForClassFields: false,
    },
  },
  module: { type: 'commonjs' },
});
const child = spawnSync(process.execPath, ['-'], {
  cwd: 'packages/reactant/test',
  env: { ...process.env, NODE_ENV: 'production' },
  input: code,
  stdio: ['pipe', 'inherit', 'inherit'],
});
if (child.error) throw child.error;
process.exitCode = child.status ?? 1;
