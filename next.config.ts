import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    agentUpgrade: "security",
  },

  async redirects() {
    return [
      {
        // Remplace l'ancienne page /rickroll (meta refresh) par une vraie redirection HTTP
        source: "/rickroll",
        destination: "https://www.youtube.com/watch?v=xvFZjo5PgG0",
        permanent: false,
      },
    ];
  },

  async headers() {
    return [
      ...["/api/:path*", "/rickroll", "/googleb1eba030c1039246.html"].map(
        (source) => ({
          source,
          headers: [{ key: "X-Robots-Tag", value: "noindex" }],
        }),
      ),
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
