---
title: 'Installation'
description: 'Create an app with the Reactant CLI or configure Reactant in an existing React project.'
---

We recommend using the reactant-cli to quickly create a brand new Reactant project. See more information about [reactant-cli](../tooling/cli.md).

## Using reactant-cli

```bash
pnpm dlx reactant-cli init my-app
cd my-app
pnpm start
```

The CLI uses TypeScript by default. Pass `--language javascript` to create a JavaScript project. Both starters use Vite and include the decorator configuration for Reactant.

## Customize the creation of an Reactant project

For a new manual setup, create a Vite React project or add Reactant to an existing React 18 application.

```bash
pnpm create vite my-app --template react-ts
cd my-app
```

Install Reactant and its React bindings.

```npm
npm install react@^18 react-dom@^18 reactant reactant-web
```

For TypeScript, enable legacy decorators and metadata and use assignment semantics for class fields.

```json title="tsconfig.json"
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "useDefineForClassFields": false
  }
}
```

The Vite starter configures this transform with Oxc. For a manual Vite 8 setup, add these options alongside the rest of your Vite configuration.

```ts title="vite.config.ts"
import { defineConfig } from 'vite';

export default defineConfig({
  oxc: {
    decorator: { legacy: true, emitDecoratorMetadata: true },
    assumptions: { setPublicClassFields: true },
  },
});
```

If your project uses Babel, enable its legacy decorator and class-property transforms. A TypeScript Babel pipeline also needs a metadata transform for constructor injection.

See the [concepts guide](./concepts.md) for a counter module and its React view. An existing Create React App project can follow the [Create React App guide](./using-create-react-app.md).
