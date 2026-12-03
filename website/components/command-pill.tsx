'use client';

import { Check, Copy } from 'lucide-react';
import { useCopy } from './use-copy';

export function CommandPill({ command }: { command: string }) {
  const { source, feedback, copy } = useCopy<HTMLElement>(command);
  return (
    <div className="command-pill">
      <span className="command-prompt" aria-hidden="true">
        $
      </span>
      <code ref={source}>{command}</code>
      <button
        type="button"
        className="command-copy"
        onClick={copy}
        aria-label="Copy command"
        title="Copy command"
      >
        {feedback === 'copied' ? (
          <Check aria-hidden="true" />
        ) : (
          <Copy aria-hidden="true" />
        )}
      </button>
      <span role="status" className="sr-only">
        {feedback === 'copied' && 'Command copied to clipboard.'}
        {feedback === 'selected' &&
          'Command selected. Use your browser copy shortcut.'}
      </span>
    </div>
  );
}
