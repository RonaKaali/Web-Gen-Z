/** @type {import('next').NextConfig} */
const nextConfig = {
  // Jadi situs statis, supaya bisa dipasang gratis di Vercel maupun Cloudflare.
  // Pengalihan alamat ada di vercel.json (Vercel) dan public/_redirects (Cloudflare).
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
