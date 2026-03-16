import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "coswin.pk",
      },
      {
        protocol: "https",
        hostname: "discountstore.pk",
      },
      {
        protocol: "https",
        hostname: "scentsnstories.pk",
      },
      {
        protocol: "https",
        hostname: "scentseduce.com",
      },
      {
        protocol: "https",
        hostname: "rjfragrances.pk",
      },
      {
        protocol: "https",
        hostname: "bavari.pk",
      },
      {
        protocol: "https",
        hostname: "needs-store.com",
      },
      {
        protocol: "https",
        hostname: "perfumehut.com.pk",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
      {
        protocol: "https",
        hostname: "www.shutterstock.com",
      },
    ],
  },
};

export default nextConfig;
