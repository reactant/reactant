---
'reactant-cli': patch
'reactant-template': patch
---

Scaffold web, shared-tab and shared-worker apps with Vite and Vitest, and install their dependencies independently of the parent pnpm or npm workspace.

Keep the destination ready to retry after a failed install and fall back to npm when pnpm is unavailable.
