/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [],
    remotePatterns: [],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // The redesigned site is a static page in public/index.html.
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/index.html' }] };
  },
  // Send old routes to the matching section of the new page.
  async redirects() {
    return [
      { source: '/apply', destination: '/#join', permanent: false },
      { source: '/contact', destination: '/#contact', permanent: false },
      { source: '/clients', destination: '/#work-with-us', permanent: false },
      { source: '/research', destination: '/#home', permanent: false },
    ];
  },
};

module.exports = nextConfig; 