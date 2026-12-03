'use client';

import { Check, Copy } from 'lucide-react';
import { useCopy } from './use-copy';

const commands = [
  'pnpm dlx reactant-cli init my-app',
  'cd my-app',
  'pnpm start',
];

export function InstallCommand() {
  const { source, feedback, copy } = useCopy<HTMLElement>(commands.join('\n'));

  return (
    <div className="install-terminal">
      <div className="install-toolbar">
        <span className="install-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="install-title">Terminal</span>
        <button type="button" className="terminal-copy" onClick={copy}>
          {feedback === 'copied' ? (
            <Check aria-hidden="true" />
          ) : (
            <Copy aria-hidden="true" />
          )}
          {feedback === 'copied' ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>
        {/* Prompts come from CSS, so selecting the text copies commands only. */}
        <code ref={source}>
          {commands.map((command, i) => (
            <span className="install-line" key={command}>
              {command}
              {i < commands.length - 1 && '\n'}
            </span>
          ))}
        </code>
      </pre>
      <span role="status" className="sr-only">
        {feedback === 'copied' && 'Commands copied to clipboard.'}
        {feedback === 'selected' &&
          'Commands selected. Use your browser copy shortcut.'}
      </span>
    </div>
  );
}
