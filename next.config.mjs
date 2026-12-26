import { readFileSync } from 'node:fs';

const optimizedImages = JSON.parse(readFileSync(new URL('./data/optimized-images.json', import.meta.url), 'utf8'));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['en', 'pt', 'de', 'fr', 'es', 'pl', 'uk'],
    defaultLocale: 'en',
  },
  images: {
    loader: 'custom',
    loaderFile: './lib/images/loader.ts',
  },
  async headers() {
    return [
      {
        source: '/images/optimized/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/videos/content-guide/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }],
      },
      {
        source: '/images/content-guide/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }],
      },
      {
        source: '/guide-banner/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }],
      },
    ];
  },
  async rewrites() {
    // Preserve existing CSS/plain-image URLs while serving compressed files.
    // Let Next apply locale matching, including its internal default locale.
    return {
      beforeFiles: Object.entries(optimizedImages).map(([source, image]) => ({
        source,
        destination: image.src,
      })),
    };
  },
  async redirects() {
    return [
      {
        source: '/en',
        has: [{ type: 'host', value: 'www.madeiralivecams.com' }],
        destination: 'https://madeiralivecams.com/',
        permanent: true,
        locale: false,
      },
      {
        source: '/en/:path*',
        has: [{ type: 'host', value: 'www.madeiralivecams.com' }],
        destination: 'https://madeiralivecams.com/:path*',
        permanent: true,
        locale: false,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.madeiralivecams.com' }],
        destination: 'https://madeiralivecams.com/:path*',
        permanent: true,
        locale: false,
      },
    ];
  },
};

export default nextConfig;
