import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://chrisonjoju.dev";

  const projectRoutes = [
    "/projects/cyberx",
    "/projects/hospital-management-system",
    "/projects/ayurveda-ai",
    "/projects/portfolio",
  ];

  const routes = ["", ...projectRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  return routes;
}
