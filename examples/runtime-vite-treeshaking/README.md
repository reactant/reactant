# runtime Vite tree-shaking verification

This example verifies narrow imports from core runtime packages after the
repo-wide tree-shaking upgrade.

Covered packages:

- `reactant-di`
- `reactant-module`
- `reactant-last-action`
- `reactant`
- `reactant-redux`
- `reactant-model`
- `reactant-web`
- `reactant-storage`
- `reactant-router`
- `reactant-router-dom`
- `reactant-ssr`

Each package is built in isolation so the verification is not polluted by shared
chunks across multiple entry points.

## Run

From the repository root:

```bash
pnpm build -p packages/reactant
pnpm build -p packages/reactant-di
pnpm build -p packages/reactant-last-action
pnpm build -p packages/reactant-model
pnpm build -p packages/reactant-module
pnpm build -p packages/reactant-redux
pnpm build -p packages/reactant-web
pnpm build -p packages/reactant-router-dom
pnpm build -p packages/reactant-router
pnpm build -p packages/reactant-storage
pnpm build -p packages/reactant-ssr
```

Then inside this example:

```bash
pnpm install
pnpm build:reactant-di
pnpm verify:reactant-di
pnpm build:reactant-module
pnpm verify:reactant-module
pnpm build:reactant-last-action
pnpm verify:reactant-last-action
pnpm build:reactant
pnpm verify:reactant
pnpm build:reactant-redux
pnpm verify:reactant-redux
pnpm build:reactant-model
pnpm verify:reactant-model
pnpm build:reactant-web
pnpm verify:reactant-web
pnpm build:reactant-storage
pnpm verify:reactant-storage
pnpm build:reactant-router
pnpm verify:reactant-router
pnpm build:reactant-router-dom
pnpm verify:reactant-router-dom
pnpm build:reactant-ssr
pnpm verify:reactant-ssr
```

Not covered in this Vite example:

- `reactant-native`, because it depends on `react-native` runtime primitives rather than browser/Vite execution.

`reactant-ssr` is verified here by aliasing `next/app` to a local stub, so the
check stays focused on bundle reachability instead of Next runtime behavior.
