/** @type {import('next').NextConfig} */
const nextConfig = {
  // Vercel handles routing in production via microfrontends.json
  output: 'standalone',
};

module.exports = nextConfig;
