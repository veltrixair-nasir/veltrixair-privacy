/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/dpoaas",
        destination: "/dpo-as-a-service",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
