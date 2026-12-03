import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Application, PageEvent, TSConfigReader } from 'typedoc';
import { load } from 'typedoc-plugin-markdown';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, '.cache/api');
const groups = [
  [
    'reactant',
    [
      'reactant/src/createApp.tsx',
      'reactant/src/testBed.ts',
      'reactant/src/hooks/useConnector.ts',
    ],
  ],
  [
    'reactant-di',
    [
      'reactant-di/src/decorators/injectable.ts',
      'reactant-di/src/decorators/optional.ts',
      'reactant-di/src/decorators/inject.ts',
      'reactant-di/src/decorators/lazy.ts',
      'reactant-di/src/decorators/multiInject.ts',
      'reactant-di/src/decorators/multiOptional.ts',
      'reactant-di/src/moduleRef.ts',
      'reactant-di/src/forwardRef.ts',
      'reactant-di/src/optional.ts',
    ],
  ],
  [
    'reactant-module',
    [
      'reactant-module/src/decorators/state.ts',
      'reactant-module/src/decorators/action.ts',
      'reactant-module/src/decorators/computed.ts',
      'reactant-module/src/decorators/autobind.ts',
      'reactant-module/src/core/subscribe.ts',
      'reactant-module/src/core/watch.ts',
      'reactant-module/src/core/view.ts',
      'reactant-module/src/core/plugin.ts',
      'reactant-module/src/core/load.ts',
      'reactant-module/src/core/applyMiddleware.ts',
      'reactant-module/src/core/createState.ts',
      'reactant-module/src/core/dispatch.ts',
      'reactant-module/src/decorators/injectable.ts',
      'reactant-module/src/decorators/lazy.ts',
    ],
  ],
  [
    'reactant-share',
    [
      'reactant-share/src/createApp.ts',
      'reactant-share/src/modules/portDetector.ts',
      'reactant-share/src/delegate.ts',
      'reactant-share/src/fork.ts',
      'reactant-share/src/modules/router.ts',
      'reactant-share/src/modules/storage.ts',
    ],
  ],
  ['reactant-router', ['reactant-router/src/router.tsx']],
  ['reactant-storage', ['reactant-storage/src/storage.tsx']],
];

// Keep the existing TypeDoc file names and heading hierarchy so published
// reference URLs and links to individual members remain usable.
rmSync(output, { recursive: true, force: true });
for (const [name, entries] of groups) {
  const app = new Application();
  app.options.addReader(new TSConfigReader());
  load(app);
  app.bootstrap({
    name,
    tsconfig: join(root, 'tsconfig.typedoc.json'),
    entryPoints: entries.map((entry) => join(root, '../packages', entry)),
    readme: 'none',
    plugin: ['none'],
    theme: 'markdown',
    hidePageTitle: true,
    hideBreadcrumbs: true,
    hideInPageTOC: true,
    entryDocument: 'index.md',
    skipErrorChecking: true,
    gitRevision: 'master',
  });

  if (name === 'reactant-share') {
    // The implementations moved into modules/, but the API names stayed flat.
    const entryPoints = app.getEntryPoints();
    app.getEntryPoints = () =>
      entryPoints?.map((entry) => ({
        ...entry,
        displayName: basename(entry.displayName),
      }));
  }
  const project = app.convert();
  if (!project) throw new Error(`TypeDoc could not read ${name}`);

  const directory = join(output, name);
  const kinds = new Set();
  app.renderer.on(PageEvent.END, (page) => {
    if (!page.contents) return;
    const kind = dirname(page.url);
    if (kind !== '.') kinds.add(kind);
    const title = page.url === 'index.md' ? name : page.model.name;
    page.contents = `---\ntitle: ${JSON.stringify(title)}\n---\n\n${page.contents}`;
  });
  await app.generateDocs(project, directory);

  for (const kind of kinds) {
    const path = join(directory, kind);
    mkdirSync(path, { recursive: true });
    writeFileSync(
      join(path, 'meta.json'),
      JSON.stringify({ title: kind[0].toUpperCase() + kind.slice(1) })
    );
  }
  writeFileSync(
    join(directory, 'meta.json'),
    JSON.stringify({ title: name, pages: ['index', '...'] })
  );
}
