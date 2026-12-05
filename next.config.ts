import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    domains: ['randomuser.me', 'ftp.goit.study'],
  },
};

export default nextConfig;
