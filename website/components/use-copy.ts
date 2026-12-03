'use client';

import { useEffect, useRef, useState } from 'react';

export type CopyFeedback = 'idle' | 'copied' | 'selected';

/**
 * Copies text to the clipboard. When the clipboard is unavailable, it selects
 * the text in `source` so people can copy it with their own shortcut.
 */
export function useCopy<T extends HTMLElement>(text: string) {
  const source = useRef<T>(null);
  const [feedback, setFeedback] = useState<CopyFeedback>('idle');

  useEffect(() => {
    if (feedback === 'idle') return;
    const timer = setTimeout(() => setFeedback('idle'), 2500);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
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

  return { source, feedback, copy };
}
