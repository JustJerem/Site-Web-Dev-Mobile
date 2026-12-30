import type { Metadata } from "next";
import { i18n } from "@/i18n-config";

export const siteUrl = "https://www.jeremieguillot.com";

/** Every page, without the language. */
export const pagePaths = ["", "/tools", "/kenottes"] as const;
type PagePath = (typeof pagePaths)[number];

/** URL of a page in each language. */
export function languageUrls(path: PagePath) {
  return Object.fromEntries(i18n.locales.map((locale) => [locale, `${siteUrl}/${locale}${path}`]));
}

/** Title, description, canonical URL and translations of a page. No language: the entry page of the site. */
export function pageMetadata({ title, description, lang, path = "" }: {
  title: string;
  description: string;
  lang?: string;
  path?: PagePath;
}): Metadata {
  const url = lang ? `${siteUrl}/${lang}${path}` : `${siteUrl}/`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languageUrls(path), ...(path === "" && { "x-default": `${siteUrl}/` }) },
    },
    openGraph: { title, description, url, type: "website" },
  };
}
