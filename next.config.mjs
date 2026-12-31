/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com'
      }
    ]
  },
  turbopack: {
    root: './'
  }
};

export default nextConfig;
