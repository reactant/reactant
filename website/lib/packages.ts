import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Reads the version of a workspace package while the site renders, so the
 * homepage follows each release. Returns undefined outside the monorepo.
 */
export function packageVersion(name: string): string | undefined {
  try {
    const file = join(process.cwd(), '../packages', name, 'package.json');
    const { version } = JSON.parse(readFileSync(file, 'utf8')) as {
      version?: string;
    };
    return version;
  } catch {
    return undefined;
  }
}
