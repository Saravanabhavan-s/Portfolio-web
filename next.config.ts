import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Open the resume in the browser's PDF viewer instead of downloading it.
        source: '/resume.pdf',
        headers: [
          { key: 'Content-Type', value: 'application/pdf' },
          { key: 'Content-Disposition', value: 'inline; filename="Saravanabhavan_S_Resume.pdf"' },
        ],
      },
    ];
  },
};

export default nextConfig;
