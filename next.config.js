/** @type {import('next').NextConfig} */
// Set NEXT_PUBLIC_BASE_PATH at build time if deploying to a GH Pages project path,
// e.g. NEXT_PUBLIC_BASE_PATH=/plant-protein-intel npm run build
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

module.exports = nextConfig;
