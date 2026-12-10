/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "zhyandigital.ir" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    unoptimized: false,
  },
  reactStrictMode: true,
};

export default nextConfig;
