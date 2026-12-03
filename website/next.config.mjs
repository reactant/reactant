import { createMDX } from 'fumadocs-mdx/next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

const basePath = process.env.BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const config = {
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
  devIndicators: false,
  agentRules: false,
  poweredByHeader: false,
  experimental: {
    agentUpgrade: false,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

const withMDX = createMDX();

export default function nextConfig(phase) {
  return withMDX({
    ...config,
    // In dev, static export validates escaped legacy URLs before the page can resolve them.
    output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : 'export',
  });
}
