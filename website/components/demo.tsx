'use client';

import { createElement, useEffect, useState } from 'react';
import { asset } from '@/lib/site';

export type DemoName = 'counter' | 'cart' | 'shared';

let runtime: Promise<void> | undefined;

function loadRuntime() {
  runtime ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = asset('/runtime/runtime.js');
    script.onload = () => resolve();
    script.onerror = () =>
      reject(new Error('Could not load the Reactant example runtime'));
    document.head.append(script);
  });
  return runtime;
}

export function LiveDemo({ name }: { name: DemoName }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    void loadRuntime().catch(() => {
      if (active) setFailed(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return createElement(
    'reactant-example',
    { 'data-demo': name },
    <p className="runtime-loading" role="status">
      {failed ? 'This example could not load.' : 'Loading the live example…'}
    </p>
  );
}
