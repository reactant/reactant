---
title: 'Shared App Coworker'
description: 'Move selected modules to a worker with Coworker.'
---

A Coworker runs selected application modules in another worker. Register
`Coworker` and provide `CoworkerOptions` with the services in `useModules`.
The host provides the worker transport. The worker registers the corresponding
service modules and sets `isCoworker: true`.

Use `createCoworker(name)` to create separate configurations when you want to
assign different groups of modules to different workers.

## Examples

The [base Coworker example](https://github.com/reactant/reactant/tree/master/examples/reactant-share-base-coworker)
runs two counter groups in dedicated workers. The
[SharedWorker Coworker example](https://github.com/reactant/reactant/tree/master/examples/reactant-share-sharedworker-coworker)
shows the same approach in a shared app.
