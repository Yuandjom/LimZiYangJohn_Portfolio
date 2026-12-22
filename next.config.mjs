/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Stop Next.js from generating an AGENTS.md file in the project.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
