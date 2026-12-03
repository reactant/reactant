<div align="center">

<a href="https://reactant.js.org/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/banner-dark.svg">
    <img alt="Reactant: build modular React apps" src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/banner-light.svg" width="100%">
  </picture>
</a>

[![CI](https://img.shields.io/github/actions/workflow/status/reactant/reactant/nodejs.yml?branch=master&style=flat-square&labelColor=18233b&label=CI&logo=github)](https://github.com/reactant/reactant/actions/workflows/nodejs.yml)
[![npm](https://img.shields.io/npm/v/reactant?style=flat-square&labelColor=18233b&color=1f8ae0&logo=npm)](https://www.npmjs.com/package/reactant)
[![downloads](https://img.shields.io/npm/dm/reactant?style=flat-square&labelColor=18233b&color=3f78f0)](https://www.npmjs.com/package/reactant)
[![types](https://img.shields.io/npm/types/reactant?style=flat-square&labelColor=18233b&color=3178c6)](https://reactant.js.org/docs/api)
[![license](https://img.shields.io/npm/l/reactant?style=flat-square&labelColor=18233b&color=7457ef)](./LICENSE)

**[Documentation](https://reactant.js.org/docs/intro)** · **[Examples](https://reactant.js.org/examples)** · **[API](https://reactant.js.org/docs/api)** · **[Blog](https://reactant.js.org/blog)** · **[Try it on StackBlitz](https://stackblitz.com/edit/reactant-ts)**

</div>

Reactant is a framework for building React applications. Modules hold state and behavior, dependency injection wires them together, and views stay small enough to read at a glance.

## Why Reactant

React renders the interface, but an application needs more than views. Each team picks a state library and a router, decides how to structure its business logic, and works to keep that logic out of UI code. Redux keeps state immutable, yet it is only a container: how to organize the state is still up to you.

Reactant answers those questions with a framework inspired by Angular. Business logic lives in injectable classes that own their state, and views stay thin: they read that state and call methods. Clear boundaries keep large apps maintainable, and every module can be tested on its own.

<table>
<tbody><tr>
<td width="50%" valign="top">
<img src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/icons/modules.svg" width="44" height="44" alt=""><br>
<b><a href="https://reactant.js.org/docs/advanced-guides/di">Compose modules with dependency injection</a></b><br>
Declare what a module needs in its constructor. Reactant builds the graph, and tests can replace any piece of it.
</td>
<td width="50%" valign="top">
<img src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/icons/state.svg" width="44" height="44" alt=""><br>
<b><a href="https://reactant.js.org/docs/basic-tutorial/state-action">Mutable syntax, immutable state</a></b><br>
Update state with plain assignments inside an <code>@action</code>. Redux and Mutative turn them into immutable updates.
</td>
</tr></tbody>
<tbody><tr>
<td width="50%" valign="top">
<img src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/icons/view.svg" width="44" height="44" alt=""><br>
<b><a href="https://reactant.js.org/docs/basic-tutorial/view-module">Views render what they read</a></b><br>
A <code>ViewModule</code> pairs a component with its services. <code>useConnector</code> subscribes it to the values it selects, so unrelated changes leave it alone.
</td>
<td width="50%" valign="top">
<img src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/icons/plugin.svg" width="44" height="44" alt=""><br>
<b><a href="https://reactant.js.org/docs/advanced-guides/pluggable">Plug in what you need</a></b><br>
Routing, persistence, and Redux middleware arrive as plugin modules that use the same injection.
</td>
</tr></tbody>
<tbody><tr>
<td width="50%" valign="top">
<img src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/icons/share.svg" width="44" height="44" alt=""><br>
<b><a href="https://reactant.js.org/docs/shared-app">Share across tabs and workers</a></b><br>
Run one app instance in a SharedWorker or a tab, and keep every window in sync with Reactant Share.
</td>
<td width="50%" valign="top">
<img src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/icons/dynamic.svg" width="44" height="44" alt=""><br>
<b><a href="https://reactant.js.org/docs/advanced-guides/dynamic-modules">Load modules on demand</a></b><br>
Split a large app into chunks: import a module with <code>import()</code> and add it to the running app with <code>load()</code>.
</td>
</tr></tbody>
<tbody><tr>
<td width="50%" valign="top">
<img src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/icons/test.svg" width="44" height="44" alt=""><br>
<b><a href="https://reactant.js.org/docs/api/reactant/modules/testBed">Test any module in isolation</a></b><br>
<code>testBed</code> creates the app without rendering, and lets you provide a stand-in for any dependency.
</td>
<td width="50%" valign="top">
<img src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/icons/platforms.svg" width="44" height="44" alt=""><br>
<b><a href="https://reactant.js.org/docs/getting-started/react-native-cli">One model, every platform</a></b><br>
Render the same modules on the web, in React Native, or on the server.
</td>
</tr></tbody>
</table>

## Quick start

Create an app with the CLI. It scaffolds a Vite project, installs the dependencies, and includes the decorator configuration Reactant needs.

```bash
pnpm dlx reactant-cli init my-app
cd my-app
pnpm start
```

The CLI uses TypeScript by default. Pass `--language javascript` for a JavaScript project, or `--type shared-tab` or `--type shared-worker` to start from a [Reactant Share](#reactant-share) template. See the [CLI reference](https://reactant.js.org/docs/tooling/cli) for every option.

<details>
<summary><b>Add Reactant to an existing React app</b></summary>
<br>

Install Reactant and its React DOM bindings:

```bash
pnpm add react@^18 react-dom@^18 reactant reactant-web
```

For TypeScript, enable legacy decorators and metadata and use assignment semantics for class fields:

```json
{
  "compilerOptions": {
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "useDefineForClassFields": false
  }
}
```

With Vite 8, configure the same transform with Oxc in `vite.config.ts`:

```ts
import { defineConfig } from 'vite';

export default defineConfig({
  oxc: {
    decorator: { legacy: true, emitDecoratorMetadata: true },
    assumptions: { setPublicClassFields: true },
  },
});
```

A Babel pipeline needs its legacy decorator and class-property transforms, and a metadata transform for constructor injection with TypeScript. The [installation guide](https://reactant.js.org/docs/getting-started/installation) covers each setup.

</details>

### Your first module

State and behavior live in a module, and the view reads that state and calls its methods:

```tsx
import React from 'react';
import {
  ViewModule,
  createApp,
  injectable,
  useConnector,
  action,
  state,
} from 'reactant';
import { render } from 'reactant-web';

@injectable()
class Counter {
  @state
  count = 0;

  @action
  increase() {
    this.count += 1;
  }
}

@injectable()
class AppView extends ViewModule {
  constructor(public counter: Counter) {
    super();
  }

  component() {
    const count = useConnector(() => this.counter.count);
    return (
      <button type="button" onClick={() => this.counter.increase()}>
        {count}
      </button>
    );
  }
}

const app = createApp({
  main: AppView,
  render,
});

app.bootstrap(document.getElementById('app'));
```

`Counter` is a plain class. `@state` marks the data Reactant keeps in the store, and `@action` turns plain assignments into immutable updates. `AppView` receives the counter through its constructor, and `useConnector` re-renders the button only when `count` changes.

<table>
<tbody><tr>
<td width="33%" valign="top"><a href="https://reactant.js.org/examples"><b>Live examples →</b></a><br>A counter, a computed cart, and a counter shared across tabs, running in the browser.</td>
<td width="33%" valign="top"><a href="https://stackblitz.com/edit/reactant-ts"><b>Open in StackBlitz →</b></a><br>Edit the counter in an online TypeScript project.</td>
<td width="33%" valign="top"><a href="https://stackblitz.com/edit/reactant-todomvc"><b>TodoMVC →</b></a><br>The classic todo app, built with Reactant modules.</td>
</tr></tbody>
</table>

## How it fits together

Every layer has one job. Views stay thin, services own the logic, and one store applies every change. Each layer depends only on the layers below it.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/architecture-dark.svg">
    <img alt="Reactant's layers from top to bottom: a View component reads state with useConnector and calls module methods; a ViewModule pairs a component with the services it needs; services are injectable classes that own state and actions; createApp builds the Redux store and adds plugins. Calls flow down and state flows up." src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/architecture-light.svg" width="100%">
  </picture>
</p>

Read more about [components](https://reactant.js.org/docs/basic-tutorial/component), [view modules](https://reactant.js.org/docs/basic-tutorial/view-module), [service modules](https://reactant.js.org/docs/getting-started/concepts#service-module), and [plugin modules](https://reactant.js.org/docs/getting-started/concepts#plugin-module).

## Reactant Share

**One app, every tab.** [Reactant Share](./packages/reactant-share) runs your app once, in a SharedWorker or a host tab, and renders it in every window. Clients send actions to that one instance, and each change reaches all of them together.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/share-dark.svg">
    <img alt="One server app runs in a SharedWorker. Two tabs, a detached window, and an iframe are its clients: their calls run in the server app, and its state syncs back to every client." src="https://raw.githubusercontent.com/reactant/reactant/HEAD/.github/assets/share-light.svg" width="100%">
  </picture>
</p>

1. A client calls a module method through `delegate()`, for example from a click handler.
2. The method runs in the server app, the one instance that holds the business logic.
3. The server app syncs the new state back to every client, and the clients only render.

<details>
<summary><b>See the code for a counter shared through a SharedWorker</b></summary>
<br>

`app.view.tsx` defines the modules that the worker and every tab share:

```tsx
import React from 'react';
import { ViewModule, injectable, useConnector, action, state } from 'reactant';
import { delegate } from 'reactant-share';

@injectable({ name: 'counter' })
class Counter {
  @state
  count = 0;

  @action
  increase() {
    this.count += 1;
  }
}

@injectable()
export class AppView extends ViewModule {
  constructor(public counter: Counter) {
    super();
  }

  component() {
    const count = useConnector(() => this.counter.count);
    return (
      <button type="button" onClick={() => delegate(this.counter, 'increase')}>
        {count}
      </button>
    );
  }
}
```

`index.tsx` starts a client in each tab:

```tsx
import { render } from 'reactant-web';
import { createSharedApp } from 'reactant-share';
import { AppView } from './app.view';

createSharedApp({
  modules: [],
  main: AppView,
  render,
  share: {
    name: 'SharedWorkerApp',
    port: 'client',
    type: 'SharedWorker',
    workerURL: 'worker.bundle.js',
  },
}).then((app) => {
  app.bootstrap(document.getElementById('app'));
});
```

`worker.tsx` runs the server app in the SharedWorker:

```tsx
import { createSharedApp } from 'reactant-share';
import { AppView } from './app.view';

createSharedApp({
  modules: [],
  main: AppView,
  // The server app renders nothing.
  render: () => {},
  share: {
    name: 'SharedWorkerApp',
    port: 'server',
    type: 'SharedWorker',
  },
});
```

</details>

Scaffold a shared app with `pnpm dlx reactant-cli init my-app --type shared-worker`, or `--type shared-tab` when one tab should host it.

| Mode                       | How it runs                                                         | Example                                                  |
| :------------------------- | :------------------------------------------------------------------ | :------------------------------------------------------- |
| SharedWorker               | The server app runs in a SharedWorker, and every tab is a client.   | [sharedworker](./examples/reactant-share-sharedworker)   |
| Shared Tab                 | One tab hosts the server app for the others.                        | [sharedtab](./examples/reactant-share-sharedtab)         |
| Detached window and iframe | Detached windows and embedded iframes join the same app as clients. | [hybrid](./examples/reactant-share-hybrid)               |
| Coworker                   | Selected modules move into a dedicated worker.                      | [base-coworker](./examples/reactant-share-base-coworker) |
| Custom transports          | Any data-transport port works, such as WebRTC.                      | [webrtc](./examples/reactant-share-webrtc)               |

SharedWorker mode runs in Chrome, Edge 79+, Safari 16+, and Opera. The [shared app guide](https://reactant.js.org/docs/shared-app) covers routing, persistence, and state that stays local to a tab.

## Packages

The core runs on its own. Add a renderer for your platform, then plugins for routing, persistence, and sharing. All 15 packages are released together under one version: [![npm](https://img.shields.io/npm/v/reactant?style=flat-square&labelColor=18233b&color=1f8ae0&label=reactant)](https://www.npmjs.com/package/reactant)

<table>
<thead><tr><th align="left">Package</th><th align="left">What it does</th></tr></thead>
<tbody>
<tr><td colspan="2"><b>Core</b></td></tr>
<tr><td><a href="./packages/reactant"><code>reactant</code></a></td><td><code>createApp</code>, <code>testBed</code>, decorators, and hooks in one import.</td></tr>
<tr><td><a href="./packages/reactant-module"><code>reactant-module</code></a></td><td>The module model behind <code>ViewModule</code>, <code>PluginModule</code>, and the store.</td></tr>
<tr><td><a href="./packages/reactant-di"><code>reactant-di</code></a></td><td>The dependency injection container and decorators.</td></tr>
<tr><td><a href="./packages/reactant-model"><code>reactant-model</code></a></td><td>Define state and actions as a plain object model.</td></tr>
<tr><td><a href="./packages/reactant-redux"><code>reactant-redux</code></a></td><td>Use classic Redux reducers and actions as a module.</td></tr>
<tr><td colspan="2"><b>Renderers</b></td></tr>
<tr><td><a href="./packages/reactant-web"><code>reactant-web</code></a></td><td>Render in the browser with React DOM.</td></tr>
<tr><td><a href="./packages/reactant-native"><code>reactant-native</code></a></td><td>Render on iOS and Android with React Native.</td></tr>
<tr><td><a href="./packages/reactant-ssr"><code>reactant-ssr</code></a></td><td>Render on the server with Next.js.</td></tr>
<tr><td colspan="2"><b>Plugins</b></td></tr>
<tr><td><a href="./packages/reactant-router"><code>reactant-router</code></a></td><td>Keep the router location in the store.</td></tr>
<tr><td><a href="./packages/reactant-router-dom"><code>reactant-router-dom</code></a></td><td>React Router DOM bindings for the router.</td></tr>
<tr><td><a href="./packages/reactant-storage"><code>reactant-storage</code></a></td><td>Persist module state across reloads.</td></tr>
<tr><td><a href="./packages/reactant-last-action"><code>reactant-last-action</code></a></td><td>Record the last action, which Reactant Share syncs.</td></tr>
<tr><td colspan="2"><b>Share and tooling</b></td></tr>
<tr><td><a href="./packages/reactant-share"><code>reactant-share</code></a></td><td>Run one app across tabs, windows, and workers.</td></tr>
<tr><td><a href="./packages/reactant-cli"><code>reactant-cli</code></a></td><td>Scaffold a new Vite project from the terminal.</td></tr>
<tr><td><a href="./packages/reactant-template"><code>reactant-template</code></a></td><td>The starter templates behind the CLI.</td></tr>
</tbody>
</table>

The workspace also contains `reactant-router-native`, which is not published to npm.

## Documentation

<table>
<tbody><tr>
<td width="50%" valign="top"><a href="https://reactant.js.org/docs/intro"><b>Introduction</b></a><br>Why Reactant separates React views from stateful application modules.</td>
<td width="50%" valign="top"><a href="https://reactant.js.org/docs/category/basic-tutorial"><b>Tutorial</b></a><br>State and actions, components, view modules, and dependency injection, one step at a time.</td>
</tr></tbody>
<tbody><tr>
<td width="50%" valign="top"><a href="https://reactant.js.org/docs/getting-started/concepts"><b>Concepts</b></a><br>Service modules, view modules, bootstrapping, and plugin modules.</td>
<td width="50%" valign="top"><a href="https://reactant.js.org/docs/category/advanced-guides"><b>Advanced guides</b></a><br>Dependency injection, plugins, routing, persistence, dynamic modules, server-side rendering, and hooks.</td>
</tr></tbody>
<tbody><tr>
<td width="50%" valign="top"><a href="https://reactant.js.org/docs/shared-app"><b>Shared apps</b></a><br>Run one app across tabs, windows, and workers with Reactant Share.</td>
<td width="50%" valign="top"><a href="https://reactant.js.org/docs/api"><b>API reference</b></a><br>Generated from the source of the core, plugin, and share packages.</td>
</tr></tbody>
</table>

Also see the [examples](https://reactant.js.org/examples), the [CLI reference](https://reactant.js.org/docs/tooling/cli), the [performance tips](https://reactant.js.org/docs/resources/performance), and the [blog](https://reactant.js.org/blog).

## FAQ

<details>
<summary><b>How does Reactant differ from Angular?</b></summary>
<br>
It is different everywhere except for dependency injection. Reactant borrows the idea of injectable services, but it renders with React and keeps state in a Redux store that <code>@action</code> methods update immutably.
</details>

<details>
<summary><b>What is the biggest advantage of Reactant?</b></summary>
<br>
It can architect a wide range of large React projects. Reactant keeps the UI lightweight and separates the concerns of the application from the UI, which greatly improves the maintainability of a project.
</details>

<details>
<summary><b>Is Reactant based entirely on React?</b></summary>
<br>
Yes, so almost every library in the React ecosystem works with it. <code>reactant-storage</code> is a plugin module based on <code>redux-persist</code>, and <code>reactant-router</code> is based on <code>react-router</code>. With <code>PluginModule</code>, you can wrap almost any React library as a module of your own.
</details>

<details>
<summary><b>Why is state immutable when <code>@action</code> methods mutate it?</b></summary>
<br>
Reactant's state management is built on Redux and Mutative. Redux keeps the shared state immutable, and Mutative lets an <code>@action</code> update that state with plain mutations.
</details>

<details>
<summary><b>Can I use another state management library?</b></summary>
<br>
Yes. If no module uses <code>@state</code>, Reactant does not run Redux, so you can use any state library you need, such as MobX or MobX-State-Tree.
</details>

More answers are in the [FAQ](https://reactant.js.org/docs/resources/faq).

## Contributing

Contributions are welcome. Set up the workspace with Node.js 22.22.2+ (22.x) or 24.15+ and the pnpm version pinned in `package.json`:

```bash
pnpm install --frozen-lockfile
```

Stage the files for one change, then run `pnpm commit` to compose a Conventional Commit with Commitizen. Run `pnpm changeset` when a change affects a published package.

| Command                                   | What it does                                                                         |
| :---------------------------------------- | :----------------------------------------------------------------------------------- |
| `pnpm lint`, `pnpm format:check`          | Check the source with Oxlint and Oxfmt.                                              |
| `pnpm format`                             | Apply formatting.                                                                    |
| `pnpm test`                               | Run the development suite and the ES2015 inheritance tests.                          |
| `pnpm test:prod`                          | Test production behavior.                                                            |
| `pnpm test:useDefineForClassFields`       | Test native class-field semantics.                                                   |
| `pnpm test:watch`                         | Rerun the tests while editing.                                                       |
| `pnpm typecheck`                          | Check the libraries, tests, examples, and documentation site with TypeScript 7.      |
| `pnpm build`                              | Create the package bundles with tsdown and emit declarations with the same compiler. |
| `pnpm build:examples`                     | Build every Vite example and its workspace dependencies.                             |
| `pnpm exec turbo dev --filter=ts-counter` | Run one example locally.                                                             |
| `pnpm test:treeshaking`                   | Check the production consumer bundles.                                               |
| `pnpm check`                              | Run the workspace checks and builds through Turborepo.                               |

The TypeDoc generators use private JavaScript compiler dependencies for their plugin APIs.

<details>
<summary><b>Releasing</b></summary>
<br>

The Reactant packages share a fixed version. Maintainers can inspect the release plan with `pnpm changeset status` and apply it with `pnpm update:version`. Commit the version changes and lockfile together. The GitHub release workflow builds and tests the workspace before running `pnpm release`.

</details>

## License

Reactant is [MIT licensed](./LICENSE).

<br>

<p align="center">
  <a href="https://reactant.js.org/"><img src="https://raw.githubusercontent.com/reactant/reactant/HEAD/logo.svg" width="44" alt="Reactant"></a>
  <br>
  <sub><a href="https://reactant.js.org/">reactant.js.org</a></sub>
</p>
