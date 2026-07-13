import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nexacore.co.id";
  const routes = [
    "",
    "/company",
    "/solutions",
    "/solutions/cloud",
    "/solutions/network",
    "/solutions/security",
    "/solutions/web",
    "/solutions/server",
    "/solutions/managed-services",
    "/infrastructure",
    "/industries",
    "/projects",
    "/insights",
    "/career",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
