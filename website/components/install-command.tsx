'use client';

import { Check, Copy, Terminal } from 'lucide-react';
import { useCopy } from './use-copy';

const commands = 'pnpm dlx reactant-cli init my-app\ncd my-app\npnpm start';

export function InstallCommand() {
  const { source, feedback, copy } = useCopy<HTMLElement>(commands);

  return (
    <div className="install-terminal">
      <div className="install-toolbar">
        <span>
          <Terminal aria-hidden="true" /> Terminal
        </span>
        <button type="button" className="terminal-copy" onClick={copy}>
          {feedback === 'copied' ? (
            <Check aria-hidden="true" />
          ) : (
            <Copy aria-hidden="true" />
          )}
          {feedback === 'copied' ? 'Copied' : 'Copy commands'}
        </button>
      </div>
      <pre>
        <code ref={source}>{commands}</code>
      </pre>
      <span role="status" className="sr-only">
        {feedback === 'copied' && 'Commands copied to clipboard.'}
        {feedback === 'selected' &&
          'Commands selected. Use your browser copy shortcut.'}
      </span>
    </div>
  );
}
