import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // AWS Amplify SSR support (required for Next.js App Router)
  output: 'standalone',
};

export default nextConfig;
