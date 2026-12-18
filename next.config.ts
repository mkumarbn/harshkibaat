import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Dev server only: lets phones and other computers on the home Wi-Fi (e.g. 192.168.31.29)
  // load the page scripts. Without this the page shows but buttons like the channel tabs do nothing.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*"],
};

export default nextConfig;
