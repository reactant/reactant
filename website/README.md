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

## Deployment

GitHub Pages serves the `gh-pages` branch at https://reactant.js.org. The output
contains the existing `CNAME` and `.nojekyll`, so publishing keeps the custom
domain.

`pnpm deploy` is pnpm's built-in command for deploying workspace packages, not
this package's `deploy` script. Running it in `website/` fails with
`ERR_PNPM_NOTHING_TO_DEPLOY` and publishes nothing. Use one of these commands
instead:

```sh
# In website/: rebuild the site, then publish it to gh-pages.
pnpm run deploy

# In the repository root: the equivalent command.
pnpm deploy:docs
```

Both commands rebuild the site through Turbo, including the TypeDoc reference
and the demo bundle, before publishing, so a stale `out/` is never shipped. To
publish an export that is already built, run `pnpm run deploy:pages` in
`website/`, or set `DEPLOY_DRY_RUN=1` to create the deploy commit without
pushing.

The publish script refuses to run when `out/` is incomplete or when it was built
with a `BASE_PATH` that differs from the current environment.

Every push to `master` that touches the site or the packages also rebuilds and
publishes the site through `.github/workflows/deploy-pages.yml`, so the deployed
site follows the branch. The workflow can also be started manually from the
Actions tab.
