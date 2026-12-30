import type { MetadataRoute } from "next";
import { languageUrls, pagePaths } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pagePaths.flatMap((path) => {
    const languages = languageUrls(path);
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
