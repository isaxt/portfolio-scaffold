/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The art gallery grew into /play; keep old links working.
  async redirects() {
    return [{ source: "/art", destination: "/play", permanent: true }];
  },
};

export default nextConfig;
