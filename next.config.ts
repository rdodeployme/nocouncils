import type { NextConfig } from "next";

const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isGithubPagesProject = Boolean(process.env.GITHUB_ACTIONS && repoName && !repoName.endsWith(".github.io"));
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (isGithubPagesProject ? `/${repoName}` : "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  typedRoutes: false
};

if (basePath) {
  nextConfig.basePath = basePath;
  nextConfig.assetPrefix = basePath;
}

nextConfig.images = {
  unoptimized: true
};

export default nextConfig;
