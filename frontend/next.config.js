/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL
  },
  i18n: {
    locales: ['en', 'fr', 'ar', 'es'],
    defaultLocale: 'en'
  }
};
module.exports = nextConfig;