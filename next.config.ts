import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["antd", "@ant-design/cssinjs", "rizzui"],
  async redirects() {
    return [
      { source: "/services/seo", destination: "/services/seo-local-seo", permanent: true },
      { source: "/services/paid-ads", destination: "/services/meta-google-ads", permanent: true },
      { source: "/services/social-media", destination: "/services/social-media-marketing", permanent: true },
      { source: "/services/cro", destination: "/services/conversion-growth", permanent: true },
      { source: "/services/email-automation", destination: "/services/email-whatsapp", permanent: true },
      { source: "/services/analytics", destination: "/services/analytics-reporting", permanent: true },
      { source: "/services/reputation", destination: "/services/reputation-reviews", permanent: true },
      { source: "/packages", destination: "/services", permanent: true },
      { source: "/faq", destination: "/#faq", permanent: true },
    ];
  },
};

export default nextConfig;
