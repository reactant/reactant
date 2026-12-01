import React, { useEffect, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadLinksPreset } from '@tsparticles/preset-links';

export default function ParticlesContainer() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void initParticlesEngine(loadLinksPreset).then(() => setReady(true));
  }, []);

  return (
    ready && (
      <Particles
        style={{ height: '310px' }}
        options={{
          preset: 'links',
          background: { color: { value: '#3fa9f5' } },
          fullScreen: { enable: false },
          detectRetina: true,
          particles: { size: { value: { min: 1, max: 2.5 } } },
        }}
      />
    )
  );
}
