import type { MetadataRoute } from "next";
import { navigationItems } from "@/data/navigation";
export default function sitemap(): MetadataRoute.Sitemap {
  return navigationItems.map(({href})=>({url:new URL(href,"https://nyotasprings.com").href}));
}
