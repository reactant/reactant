import { cpSync, rmSync } from 'node:fs';

const target = new URL('../public/runtime/', import.meta.url);
rmSync(target, { recursive: true, force: true });
cpSync(new URL('../demos/dist/', import.meta.url), target, { recursive: true });
