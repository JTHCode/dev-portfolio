import type { MetadataRoute } from "next";
import { getProjects } from "../lib/content";

const SITE = "https://joshhurlburt.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/work",
    ...getProjects().map((p) => `/work/${p.slug}`),
  ].map((path) => ({ url: SITE + path }));
}
