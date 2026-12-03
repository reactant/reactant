import { Command } from 'commander';
import fs from 'fs-extra';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import spawn from 'cross-spawn';
import { createInitCommand } from '../src/init';

vi.mock('cross-spawn', () => ({ default: { sync: vi.fn() } }));

const init = (root: string) => {
  const command = new Command() as Command;
  createInitCommand(command, { name: 'reactant-cli' });
  command.parse(['node', 'reactant-cli', 'init', root]);
};

const successfulInstall = {
  pid: 0,
  output: [],
  status: 0,
  signal: null,
  stdout: '',
  stderr: '',
};

test('a failed install leaves a starter destination ready to retry', () => {
  const parent = fs.mkdtempSync(join(tmpdir(), 'reactant-cli-test-'));
  const originalExitCode = process.exitCode;
  const install = vi.mocked(spawn.sync);
  onTestFinished(() => {
    install.mockReset();
    process.exitCode = originalExitCode;
    fs.removeSync(parent);
  });
  const root = join(parent, 'app');
  fs.mkdirSync(root);
  fs.writeFileSync(join(root, 'README.md'), 'Existing documentation');
  fs.writeFileSync(join(root, '.gitignore'), 'existing-rule');

  let status = 47;
  install.mockImplementation((manager, args, options) => {
    expect(manager).toBe('pnpm');
    expect(args).toContain('--ignore-workspace');
    const cwd = options!.cwd as string;
    expect(cwd).not.toBe(root);
    expect(fs.readJsonSync(join(cwd, 'package.json')).name).toBe('app');
    fs.ensureDirSync(join(cwd, 'node_modules'));
    return { ...successfulInstall, status };
  });

  init(root);
  expect(process.exitCode).toBe(47);
  expect(fs.readdirSync(parent)).toEqual(['app']);
  expect(fs.readdirSync(root).sort()).toEqual(['.gitignore', 'README.md']);
  expect(fs.readFileSync(join(root, '.gitignore'), 'utf8')).toBe(
    'existing-rule'
  );

  status = 0;
  process.exitCode = originalExitCode;
  init(root);
  expect(fs.existsSync(join(root, 'node_modules'))).toBe(true);
  expect(fs.readFileSync(join(root, 'README.md'), 'utf8')).toBe(
    'Existing documentation'
  );
  expect(fs.readFileSync(join(root, '.gitignore'), 'utf8')).toMatch(
    /^existing-rule\n/
  );
});

test('can initialize a writable directory inside a read-only parent', () => {
  const parent = fs.mkdtempSync(join(tmpdir(), 'reactant-cli-test-'));
  const root = join(parent, 'app');
  fs.mkdirSync(root);
  const install = vi.mocked(spawn.sync).mockReturnValue(successfulInstall);
  const createTemporaryDirectory = vi
    .spyOn(fs, 'mkdtempSync')
    .mockImplementationOnce(() => {
      throw Object.assign(new Error('Read-only parent'), { code: 'EACCES' });
    });
  const originalExitCode = process.exitCode;
  onTestFinished(() => {
    createTemporaryDirectory.mockRestore();
    install.mockReset();
    process.exitCode = originalExitCode;
    fs.removeSync(parent);
  });

  init(root);

  expect(createTemporaryDirectory).toHaveBeenNthCalledWith(
    1,
    join(parent, '.reactant-')
  );
  expect(createTemporaryDirectory).toHaveBeenNthCalledWith(
    2,
    join(tmpdir(), 'reactant-')
  );
  expect(install).toHaveBeenCalledOnce();
  expect(fs.readJsonSync(join(root, 'package.json')).name).toBe('app');
});
