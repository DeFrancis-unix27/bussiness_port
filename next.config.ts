import type { NextConfig } from "next";

type RemotePattern = {
  protocol: "http" | "https";
  hostname: string;
  port?: string;
  pathname?: string;
};

function parseImageHosts(value: string | undefined): RemotePattern[] {
  const entries = (value ?? "res.cloudinary.com")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

  return entries.flatMap((entry) => {
    try {
      const url = new URL(entry.includes("://") ? entry : `https://${entry}`);
      const protocol = url.protocol === "http:" ? "http" : "https";
      const pathname =
        url.pathname && url.pathname !== "/"
          ? `${url.pathname.replace(/\/$/, "")}/**`
          : undefined;

      return [
        {
          protocol,
          hostname: url.hostname,
          ...(url.port ? { port: url.port } : {}),
          ...(pathname ? { pathname } : {}),
        },
      ];
    } catch {
      return [];
    }
  });
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: parseImageHosts(process.env.IMAGE_HOSTS),
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  agentRules: false,
};

export default nextConfig;
