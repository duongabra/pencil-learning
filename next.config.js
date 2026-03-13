/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['api.placeholder.com'],
  },
  // Enable standalone output for Docker
  output: 'standalone',
}

module.exports = nextConfig
