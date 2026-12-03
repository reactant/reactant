# Reactant documentation

The website uses Next.js and Fumadocs. Run these commands from the monorepo root
with the Node.js version and pnpm version specified in the root package.

```sh
pnpm install --frozen-lockfile
pnpm start:docs
```

Guides are under `website/docs/`, with navigation in `meta.json`. Articles are
under `website/blog/`. TypeDoc generates the API reference in an ignored cache
from the package sources. The TypeDoc and live demo dependencies build
automatically through the root Turbo tasks.

The live examples in `website/demos/` use the workspace's Reactant packages
with React 18, inside browser-only mounts. Fumadocs has its own React 19
runtime. Changing a demo requires restarting the site dev task to rebuild the
example assets.

## Static build

```sh
pnpm build:docs
pnpm --dir website serve
```

The static output is `website/out/`. Search uses an index bundled with the
output. Set `BASE_PATH=/reactant` before building to serve from a subpath. Use
the empty/default base path for `reactant.js.org`.

Run `pnpm publish:docs` to build and publish the output to the repository's
`gh-pages` branch. The output includes the existing `CNAME` and `.nojekyll`.
