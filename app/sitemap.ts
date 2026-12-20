import type { MetadataRoute } from "next";
import { subsystems } from "@/content/subsystems";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/subsystems", "/about", "/sponsors", "/join"];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.8 })),
    ...subsystems.map((s) => ({ url: `${siteUrl}/subsystems/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
