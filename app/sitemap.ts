import type { MetadataRoute } from "next";
import { subsystems } from "@/content/subsystems";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/subsystems", "/about", "/sponsors", "/join"];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.8 })),
    ...subsystems.map((s) => ({ url: `${siteUrl}/subsystems/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
