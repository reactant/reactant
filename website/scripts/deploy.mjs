#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import ghpages from 'gh-pages';

const websiteDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(websiteDir, 'out');
const dryRun =
  process.env.DEPLOY_DRY_RUN === '1' || process.argv.includes('--dry-run');
const basePath = (process.env.BASE_PATH ?? '').replace(/\/+$/, '');

function git(args) {
  return execFileSync('git', args, {
    cwd: websiteDir,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();
}

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

// Commits are made inside gh-pages' own clone, so give it an identity up front:
// the local git configuration when it exists, a bot account on GitHub Actions.
function resolveUser() {
  if (process.env.GITHUB_ACTIONS === 'true') {
    return {
      name: 'github-actions[bot]',
      email: '41898282+github-actions[bot]@users.noreply.github.com',
    };
  }

  try {
    const name = git(['config', '--get', 'user.name']);
    const email = git(['config', '--get', 'user.email']);
    if (name && email) return { name, email };
  } catch {
    // Fall through to the identity configured in the deploy clone.
  }

  return undefined;
}

if (!existsSync(distDir) || !statSync(distDir).isDirectory()) {
  fail(
    'website/out does not exist. Run `pnpm run deploy` in website/ or `pnpm deploy:docs` from the repo root to build and publish in one step.'
  );
}

for (const file of ['index.html', '404.html', 'CNAME', '.nojekyll']) {
  if (!existsSync(join(distDir, file))) {
    fail(
      `website/out/${file} is missing, so the static export is incomplete. Rebuild with \`pnpm build:docs\` before publishing.`
    );
  }
}

// A build for a subpath cannot be served from the custom domain at the root,
// and Next.js only rewrites asset URLs at build time.
const html = readFileSync(join(distDir, 'index.html'), 'utf8');
const builtBasePath = html.match(/(?:src|href)="([^"]*)\/_next\//)?.[1] ?? '';
if (builtBasePath !== basePath) {
  fail(
    `website/out was built with base path "${builtBasePath}", but BASE_PATH is "${basePath}". Rebuild with the same BASE_PATH before publishing.`
  );
}

let commit;
try {
  commit = git(['rev-parse', 'HEAD']);
} catch {
  fail('Unable to read the current commit. Run this script inside git.');
}

const message = `Deploy website - based on ${commit}`;
const options = {
  dotfiles: true,
  message,
  push: !dryRun,
  user: resolveUser(),
};

if (process.env.DEPLOY_REPO) {
  options.repo = process.env.DEPLOY_REPO;
}

console.log(
  `\nPublishing website/out (base path "${basePath || '/'}") to the gh-pages branch${dryRun ? ' (dry run, no push)' : ''}...`
);

await new Promise((resolvePublish, rejectPublish) => {
  ghpages.publish(distDir, options, (error) => {
    if (!error) {
      resolvePublish();
      return;
    }

    if (/Remote url mismatch/.test(error.message)) {
      rejectPublish(
        new Error(
          `${error.message}\nRun \`pnpm exec gh-pages-clean\` in website/ and try again.`
        )
      );
      return;
    }

    rejectPublish(error);
  });
});

console.log(`✔ ${dryRun ? 'Prepared' : 'Published'} "${message}"`);
