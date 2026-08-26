/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['ghchart.rshah.org'],
    unoptimized: true
  },
  experimental: {
    optimizeCss: true
  }
}

module.exports = nextConfig
