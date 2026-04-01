import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Required for Payload 3.x to work with Next.js App Router
    serverExternalPackages: ["@payloadcms/db-postgres", "payload", "esbuild"],
};

export default withPayload(nextConfig);
