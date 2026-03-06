const withNextIntl = require('next-intl/plugin')('./src/i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
    ],
  },
  reactStrictMode: true,
  experimental: {
    // Cache các route đã visit — khi quay lại trang cũ không cần fetch lại server
    staleTimes: {
      dynamic: 60,   // cache dynamic page 60 giây
      static: 300,   // cache static page 5 phút
    },
  },
}

module.exports = withNextIntl(nextConfig);
