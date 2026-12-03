---
title: 'Persistence'
description: 'Persist state in a shared application.'
---

Use `Storage` and `StorageOptions` from `reactant-share` to persist state in a
shared app. Configure your storage adapter through `StorageOptions` and use
`setStorage` to choose which state each module persists.

The server port persists shared state and synchronizes rehydrated values to
clients. A client can set `disableClientRehydrated: true` to get shared state
from the server on startup.

## Examples

The [SharedWorker example](https://github.com/reactant/reactant/tree/master/examples/reactant-share-sharedworker)
uses localForage in its browser and worker entries. See the
[Storage reference](/docs/api/reactant-share/classes/storage.Storage) for the available methods.
