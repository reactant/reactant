---
title: 'Shared App Routing'
description: 'Control routing in applications running across browser contexts.'
---

Register `Router` and `RouterOptions` from `reactant-share` on the ports that
participate in routing. The browser views can use hash history so routes also
work on a static host.

Tabs with the same `portName` can synchronize their routes. Give a detached view
a different `portName` when it should keep its own navigation while sharing
application state.

## Examples

The [SharedWorker example](https://github.com/reactant/reactant/tree/master/examples/reactant-share-sharedworker)
registers the router from both the browser and worker entries. See the
[shared Router reference](/docs/api/reactant-share/classes/router.Router) for configuration and methods.
