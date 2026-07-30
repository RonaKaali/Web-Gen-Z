/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Optimasi gambar biar loading lebih cepet
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 768, 1024, 1280, 1536],
    minimumCacheTTL: 31536000, // cache 1 tahun
  },
  // Compress HTML, CSS, JS
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
