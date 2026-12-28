"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { i18n } from "../i18n-config";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    // Detect preferred language
    const preferredLang = navigator.language.split("-")[0];
    const isSupported = (i18n.locales as readonly string[]).includes(preferredLang);

    // The redirect reloads the page and would lose where the visitor came from: hand it over to mesure.js.
    try {
      if (document.referrer) sessionStorage.setItem("mesure.provenance", document.referrer);
    } catch {}

    // Redirect to the supported language or fallback to default, keeping the campaign parameters
    router.replace(`/${isSupported ? preferredLang : i18n.defaultLocale}${location.search}`);
  }, [router]);

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontFamily: "sans-serif" }}>
      <p>Loading...</p>
    </div>
  );
}
