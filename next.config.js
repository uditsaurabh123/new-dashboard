/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // If you deploy the dashboard on a different subdomain/port than Django,
  // set NEXT_PUBLIC_API_BASE_URL in .env.local to point at your DRF API.
};

module.exports = nextConfig;
