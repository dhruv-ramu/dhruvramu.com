import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old thin pages: send them to the homepage sections or the resume.
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/resume", destination: "/Dhruv_Ramu_Resume.pdf", permanent: false },
      // Old resume link, in case it was shared anywhere.
      {
        source: "/Dhruv_Business_Consulting_Resume_2026.pdf",
        destination: "/Dhruv_Ramu_Resume.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
