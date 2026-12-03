import { Command } from 'commander';
import chalk from 'chalk';
import path from 'path';
import fs from 'fs-extra';
import spawn from 'cross-spawn';
import { checkAppName, isSafeToCreateProjectIn } from 'installation';
import { PackageJson } from './index';

export const supportLanguageMap = {
  ts: 'typescript',
  typescript: 'typescript',
  js: 'javascript',
  javascript: 'javascript',
} as const;

export const supportTypeMap = {
  native: 'native',
  web: 'web',
  'shared-tab': 'shared-tab',
  'shared-worker': 'shared-worker',
} as const;

export const supportLanguages = Array.from(
  new Set(Object.values(supportLanguageMap))
);

interface Options {
  verbose: boolean;
  type: keyof typeof supportTypeMap;
  language: keyof typeof supportLanguageMap;
  useNpm: boolean;
  usePnp: boolean;
}

export const createInitCommand = (
  command: Command,
  packageJson: PackageJson
) => {
  const [appType] = packageJson!
    .name!.replace(/^./, (i) => i.toUpperCase())
    .split('-');
  command
    .command('init')
    .alias('i')
    .arguments('<project-directory>')
    .usage('<project-directory> [options]')
    .description(`create a ${appType} project`)
    .option(
      '-l, --language <language>',
      `specify a development language(${supportLanguages.join('/')})`,
      supportLanguageMap.typescript
    )
    .option(
      '-t, --type <type>',
      `create a ${appType} project`,
      supportTypeMap.web
    )
    .option('-v, --verbose', 'print verbose logs', false)
    .option('--use-npm', 'use npm for the package manager', false)
    .option('--use-pnp', 'use yarn PnP feature', false)
    .action(
      (projectName, { verbose, type, language, useNpm, usePnp }: Options) => {
        const native = type === 'native';
        if (native) {
          console.log(
            chalk.red(
              `Currently, reactant-cli does not support initializing a react-native project.`
            )
          );
          process.exit(1);
        }
        if (typeof supportTypeMap[type] === 'undefined') {
          console.log(
            chalk.red(
              `The type ${type} is invalid, '--type' or '-t' supports only ${Object.keys(
                supportTypeMap
              ).join(', ')}.`
            )
          );
          process.exit(1);
        }
        if (typeof supportLanguageMap[language] === 'undefined') {
          console.log(
            chalk.red(
              `The language ${language} is invalid, '--language' or '-l' supports only ${Object.keys(
                supportLanguageMap
              ).join(', ')}.`
            )
          );
          process.exit(1);
        }
        const root = path.resolve(projectName);
        const name = path.basename(root);
        const template = path.resolve(
          path.dirname(require.resolve('reactant-template/package.json')),
          'templates',
          type,
          supportLanguageMap[language]
        );
        const manifest = fs.readJsonSync(path.join(template, 'template.json'));
        checkAppName(name, [
          ...Object.keys(manifest.dependencies),
          'reactant-cli',
          'reactant-native',
        ]);
        fs.ensureDirSync(root);
        if (!isSafeToCreateProjectIn(root, name)) {
          process.exitCode = 1;
          return;
        }

        fs.copySync(path.join(template, 'template'), root, {
          overwrite: false,
          filter: (file) => path.basename(file) !== 'gitignore',
        });
        fs.appendFileSync(
          path.join(root, '.gitignore'),
          fs.readFileSync(path.join(template, 'template/gitignore'))
        );
        fs.writeJsonSync(
          path.join(root, 'package.json'),
          {
            name,
            version: '0.0.1',
            private: true,
            ...manifest,
          },
          { spaces: 2 }
        );

        const manager = useNpm ? 'npm' : usePnp ? 'yarn' : 'pnpm';
        const args = ['install'];
        if (manager === 'pnpm') args.push('--ignore-workspace');
        if (manager === 'npm') args.push('--workspaces=false');
        if (manager === 'yarn') args.push('--enable-pnp');
        if (verbose)
          args.push(
            manager === 'pnpm' ? '--reporter=append-only' : '--verbose'
          );
        const result = spawn.sync(manager, args, {
          cwd: root,
          stdio: 'inherit',
        });
        if (result.error) throw result.error;
        if (result.status !== 0) {
          process.exitCode = result.status ?? 1;
          return;
        }
        console.log(
          `Created ${name}. Run ${manager} start in ${root} to start Vite.`
        );
      }
    );
};
