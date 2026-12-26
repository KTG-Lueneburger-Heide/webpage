/** @type {import('next').NextConfig} */

const nextConfig = {
  allowedDevOrigins: ['172.21.25.25'],
  images: { unoptimized: true },
  turbopack: {
    rules: {
      '*.{yaml,yml}': {
        loaders: ['yaml-loader'],
        as: '*.js',
      },
    },
  },
  output: 'export',
  distDir: 'dist',
};

  

export default nextConfig;