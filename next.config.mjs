/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path((?!auth).*)",
        destination: "https://doctor-appointment-system-ruby-six.vercel.app/api/:path*", // Backend URL
      },
    ];
  },
};

export default nextConfig;
