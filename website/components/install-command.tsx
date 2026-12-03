'use client';

import { Check, Copy, Terminal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const commands = 'pnpm dlx reactant-cli init my-app\ncd my-app\npnpm start';

export function InstallCommand() {
  const source = useRef<HTMLElement>(null);
  const [feedback, setFeedback] = useState<'idle' | 'copied' | 'selected'>(
    'idle'
  );

  useEffect(() => {
    if (feedback === 'idle') return;
    const timer = setTimeout(() => setFeedback('idle'), 2500);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(commands);
      setFeedback('copied');
    } catch {
      const selection = window.getSelection();
      if (!source.current || !selection) return;
      const range = document.createRange();
      range.selectNodeContents(source.current);
      selection.removeAllRanges();
      selection.addRange(range);
      setFeedback('selected');
    }
  }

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
