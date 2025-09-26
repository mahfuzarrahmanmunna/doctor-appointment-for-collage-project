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
        source: "/api/:path*", // Local fetch like /api/all-doctor
        destination: "https://doctor-appointment-system-ruby-six.vercel.app/api/:path*", // Backend URL
      },
    ];
  },
};

export default nextConfig;
