import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // این اپ دیتابیس‌محور است (کوکی سشن + SQLite) → رندر سمت سرور در هر درخواست
  // مدل کلاسیک: با force-dynamic در layout سایت سازگار است
  cacheComponents: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
