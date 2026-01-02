/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    domains: ["res.cloudinary.com"],
  },
  // REMOVE the headers() function - let middleware handle headers
  // Or keep it only if you're not using middleware for headers
};

export default nextConfig;