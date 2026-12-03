---
title: 'Reactant CLI'
description: 'Scaffold Reactant web, SharedTab, and SharedWorker projects.'
---

## Create a Reactant project

```bash
pnpm dlx reactant-cli init my-app
cd my-app
pnpm start
```

The CLI installs dependencies with pnpm by default. The generated project includes Vite for development and production builds and Vitest for tests. Run `pnpm build` or `pnpm test` from the project directory.

- Use `-l <language>`or `--language <language>` for specifying a language, support `js`, `ts`, `javascript`, and `typescript`, the default is `typescript`.

- Use `-t <type>`or `--type <type>` for specifying a type app, support `web`, `shared-tab`, and `shared-worker`, the default is `web`.

> `shared-tab` and `shared-worker` are shared App project templates based on `reactant-share`.

## Generate files

### Generate a service file

```bash
pnpm dlx reactant-cli generate service FooBar
# or alias
pnpm dlx reactant-cli g s FooBar
```

### Generate a view file

```bash
pnpm dlx reactant-cli generate view FooBarView
# or alias
pnpm dlx reactant-cli g v FooBarView
```

---

- Use `-l <language>`or `--language <language>` for specifying a language, support `js`, `ts`, `javascript`, and `typescript`, the default is `typescript`.
- Use `-w` or `--withTests` for creating tests files, the default is not creating tests files.
- Use `-s <src>` or `--src <src>` for specifying source files path in your project root path, the default is `src`.

> It supports creating multiple files in any directory in the project using this command
