import type { MetadataRoute } from "next";
import { allProjects, projectPath } from "@/const/works";
import { absoluteUrl } from "@/utils/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/projects",
    ...allProjects.map(({ slug }) => projectPath(slug)),
  ].map((path) => ({ url: absoluteUrl(path) }));
}
