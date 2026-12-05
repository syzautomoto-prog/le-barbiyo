import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/mentions-legales/", "/confidentialite/"].map((p) => ({ url: `${site.url}${p}` }));
}
