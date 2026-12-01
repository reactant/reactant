---
sidebar_position: 1
---

# Installation

We recommend using the reactant-cli to quickly create a brand new Reactant project. See more information about [reactant-cli](../tooling/cli.md).

## Using reactant-cli

```bash
pnpm dlx reactant-cli init my-app
cd my-app
pnpm start
```

The CLI uses TypeScript by default. Pass `--language javascript` to create a JavaScript project. Both starters use Vite and include the decorator configuration for Reactant.

## Customize the creation of an Reactant project

> If you've already created your project using reactant-cli, please skip this section.

If you need to customize to create Reactant project, then you can do the following steps:

First, build a React project and you can visit [here](https://reactjs.org/docs/create-a-new-react-app.html) for more information.

then install Reactant dependencies:

```bash npm2yarn
npm install reactant reactant-web
```

And set up the following related configuration.

> If using JavaScript, make sure you have `@babel/plugin-propose-decorators` and `@babel/plugin-propose-class-properties` installed and configured for Babel.

> If using TypeScript, make sure to enable `experimentalDecorators` and `emitDecoratorMetadata` in `tsconfig.json`.

> If using TypeScript with Babel, you can install `babel-plugin-transform-typescript-metadata` for supporting TypeScript metadata with dependency injection, and set the babel configuration about it.
