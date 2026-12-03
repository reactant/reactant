import type { ReactNode } from 'react';

/**
 * Editor-style chrome around live examples. With `tabs`, the title bar sits
 * behind the tab list so dots, tabs, and the live badge share one row.
 */
export function CodeWindow({
  title,
  tabs = false,
  children,
}: {
  title?: string;
  tabs?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="code-window" data-tabs={tabs || undefined}>
      <div className="code-window-inner">
        <div className="code-window-bar">
          <span className="code-window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {title && <span className="code-window-title">{title}</span>}
          <span className="code-window-live">
            <span className="live-dot" aria-hidden="true" />
            <span>
              Live
              <span className="code-window-live-long"> in your browser</span>
            </span>
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
