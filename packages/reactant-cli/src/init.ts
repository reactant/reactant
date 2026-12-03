import { Command } from 'commander';
import chalk from 'chalk';
import path from 'path';
import { tmpdir } from 'node:os';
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

type PackageManager = 'npm' | 'pnpm' | 'yarn';

const installDependencies = (
  cwd: string,
  manager: PackageManager,
  verbose: boolean
) => {
  const installFlag = {
    npm: '--workspaces=false',
    pnpm: '--ignore-workspace',
    yarn: '--enable-pnp',
  }[manager];
  const args = ['install', installFlag];
  if (verbose) {
    args.push(manager === 'pnpm' ? '--reporter=append-only' : '--verbose');
  }
  return spawn.sync(manager, args, { cwd, stdio: 'inherit' });
};

const createStagingDirectory = (root: string) => {
  const parent = path.dirname(root);
  try {
    fs.ensureDirSync(parent);
    return fs.mkdtempSync(path.join(parent, '.reactant-'));
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (
      !fs.existsSync(root) ||
      !code ||
      !['EACCES', 'EPERM', 'EROFS'].includes(code)
    ) {
      throw error;
    }
    return fs.mkdtempSync(path.join(tmpdir(), 'reactant-'));
  }
};

const moveProject = (staging: string, root: string, name: string) => {
  if (!fs.existsSync(root)) {
    fs.chmodSync(staging, 0o777 & ~process.umask());
    fs.renameSync(staging, root);
    return true;
  }
  if (!isSafeToCreateProjectIn(root, name)) return false;

  // Claim the destination before moving files so concurrent init commands cannot overwrite each other.
  const packageFile = path.join(root, 'package.json');
  fs.copyFileSync(
    path.join(staging, 'package.json'),
    packageFile,
    fs.constants.COPYFILE_EXCL
  );
  const addedFiles = [packageFile];
  try {
    for (const file of fs.readdirSync(staging)) {
      if (file === 'package.json' || file === '.gitignore') continue;
      const target = path.join(root, file);
      if (file === 'README.md' && fs.existsSync(target)) continue;
      fs.moveSync(path.join(staging, file), target);
      addedFiles.push(target);
    }

    const gitignore = path.join(root, '.gitignore');
    const templateIgnore = path.join(staging, '.gitignore');
    if (fs.existsSync(gitignore)) {
      const original = fs.readFileSync(gitignore, 'utf8');
      const separator = original && !original.endsWith('\n') ? '\n' : '';
      fs.appendFileSync(
        gitignore,
        separator + fs.readFileSync(templateIgnore, 'utf8')
      );
    } else {
      fs.moveSync(templateIgnore, gitignore);
    }
    return true;
  } catch (error) {
    for (const file of addedFiles.reverse()) fs.removeSync(file);
    throw error;
  }
};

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
        if (fs.existsSync(root) && !isSafeToCreateProjectIn(root, name)) {
          process.exitCode = 1;
          return;
        }

        let staging: string | undefined;
        try {
          staging = createStagingDirectory(root);
          fs.copySync(path.join(template, 'template'), staging);
          fs.renameSync(
            path.join(staging, 'gitignore'),
            path.join(staging, '.gitignore')
          );
          fs.writeJsonSync(
            path.join(staging, 'package.json'),
            { name, version: '0.0.1', private: true, ...manifest },
            { spaces: 2 }
          );

          let manager: PackageManager = useNpm
            ? 'npm'
            : usePnp
              ? 'yarn'
              : 'pnpm';
          let result = installDependencies(staging, manager, verbose);
          if (
            manager === 'pnpm' &&
            (result.error as NodeJS.ErrnoException | undefined)?.code ===
              'ENOENT'
          ) {
            manager = 'npm';
            result = installDependencies(staging, manager, verbose);
          }
          if (result.error) throw result.error;
          if (result.status !== 0) {
            process.exitCode = result.status ?? 1;
            return;
          }
          if (!moveProject(staging, root, name)) {
            process.exitCode = 1;
            return;
          }
          console.log(
            `Created ${name}. Run ${manager} start in ${root} to start Vite.`
          );
        } catch (error) {
          console.error(
            chalk.red(error instanceof Error ? error.message : String(error))
          );
          process.exitCode = 1;
        } finally {
          if (staging) fs.removeSync(staging);
        }
      }
    );
};
