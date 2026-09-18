/** @type {import('next').NextConfig} */

const nextConfig = {
  // =========================================================
  // STATIC EXPORT
  // =========================================================
  // npm run build ke baad complete static website
  // /out folder mein generate hogi.
  output: 'export',

  // /about/index.html
  // /contact/index.html
  // /blog/index.html
  // etc.
  //
  // cPanel / normal Apache hosting ke liye better compatibility.
  trailingSlash: true,

  reactStrictMode: true,

  // Static hosting par compression Apache/cPanel handle karega.
  compress: true,

  poweredByHeader: false,

  // =========================================================
  // IMAGES
  // =========================================================
  // Static export ke liye Next Image Optimization server
  // available nahi hota, isliye unoptimized required hai.
  images: {
    unoptimized: true,

    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
      },
    ],
  },
};

module.exports = nextConfig;