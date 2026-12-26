const createNextIntlPlugin = require('next-intl/plugin');
const withNextIntl = createNextIntlPlugin('./i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Direcciones anteriores que ya pueden estar compartidas.
  async redirects() {
    return [
      { source: '/galeria', destination: '/archivo', permanent: false },
      { source: '/:locale(en|pt)/galeria', destination: '/:locale/archivo', permanent: false },
    ];
  },
};

module.exports = withNextIntl(nextConfig);
