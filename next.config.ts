import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  reactCompiler: true,
  experimental: {
    optimizePackageImports: ["@base-ui/react", "sonner"],
  },
  async redirects() {
    return [
      // Former name of Power Platform Configurator.
      {
        source:
          "/:base(products|store/products|solutions)/helvety-power-platform-tools",
        destination: "/solutions/helvety-power-platform-configurator",
        permanent: true,
      },
      { source: "/products", destination: "/solutions", permanent: true },
      // Only products that still exist; retired ones stay a 404.
      {
        source:
          "/products/:slug(helvety-pdf|helvety-image-editor|helvety-screen-tools|helvety-spo-explorer|helvety-power-platform-configurator)",
        destination: "/solutions/:slug",
        permanent: true,
      },
      { source: "/store", destination: "/solutions", permanent: true },
      {
        source: "/store/products",
        destination: "/solutions",
        permanent: true,
      },
      {
        source: "/store/products/:slug",
        destination: "/solutions/:slug",
        permanent: true,
      },
      {
        source: "/store/api/:path*",
        destination: "/solutions/api/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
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
