/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/projects/vertex-vault",
        destination: "/#portofolio",
        permanent: true,
      },
      {
        source: "/projects/vertex-eq",
        destination: "/#portofolio",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
