// next.config.mjs
const nextConfig = {
  distDir: '.next', // Ensure this is set to the default directory
  env: {
    AUTH0_SECRET: process.env.AUTH0_SECRET,
    AUTH0_BASE_URL: process.env.AUTH0_BASE_URL,
    AUTH0_ISSUER_BASE_URL: process.env.AUTH0_ISSUER_BASE_URL,
    AUTH0_CLIENT_ID: process.env.AUTH0_CLIENT_ID,
    AUTH0_CLIENT_SECRET: process.env.AUTH0_CLIENT_SECRET,
    COOKIE_SECRET: process.env.COOKIE_SECRET, // Add other necessary environment variables
  },
};

export default nextConfig;
