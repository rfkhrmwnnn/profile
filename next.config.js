/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["i.pravatar.cc", "cdn.crypty.workers.dev"],
  },
};

module.exports = nextConfig;
