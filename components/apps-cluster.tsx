import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/dictionaries/get-dictionary";
import type { Locale } from "@/i18n-config";
import { cn } from "@/lib/utils";

interface App {
  key: keyof Dictionary["apps"];
  image: string;
  /** External site, or a path of this site (without the language). */
  href: string;
}

const apps: App[] = [
  { key: "kenottes", image: "/images/kenottes.png", href: "/kenottes" },
  { key: "papillons", image: "/images/papillons.png", href: "https://guidedespapillons.fr/" },
  { key: "secrets", image: "/images/secrets.png", href: "https://www.secretsdelyon.fr" },
  { key: "bivy", image: "/images/bivy.png", href: "https://bivy.club/" },
  { key: "trainguessr", image: "/images/trainguessr.png", href: "https://trainguessr.com/" },
  { key: "petitlecteur", image: "/images/petitlecteur.png", href: "https://petitlecteur.fr/" },
];

export function AppsCluster({ dictionary, lang }: { dictionary: Dictionary; lang: Locale }) {
  return (
    <span className="group/apps inline-flex gap-2 sm:gap-0">
      {apps.map((app, index) => {
        const isExternal = app.href.startsWith("https://");
        // Icons overlap at rest and spread out from the middle of the cluster on hover.
        const offset = index - (apps.length - 1) / 2;
        return (
          <Link
            key={app.key}
            href={isExternal ? app.href : `/${lang}${app.href}`}
            target={isExternal ? "_blank" : undefined}
            style={{ "--rest": `${offset * -6}px`, "--spread": `${offset * 3}px` } as React.CSSProperties}
            className="group/app relative transition-transform duration-200 hover:z-10 focus-visible:z-10 sm:translate-x-(--rest) sm:group-hover/apps:translate-x-(--spread)"
          >
            <Image
              src={app.image}
              alt={dictionary.apps[app.key]}
              width={40}
              height={40}
              className={cn(
                "rounded-xl border border-black/10 bg-white object-cover shadow-sm transition-transform duration-200 sm:group-hover/apps:rotate-0",
                index % 2 === 0 ? "sm:-rotate-6" : "sm:rotate-3"
              )}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-black px-2.5 py-1 text-xs text-white opacity-0 transition-opacity group-hover/app:opacity-100 group-focus-visible/app:opacity-100"
            >
              {dictionary.apps[app.key]}
            </span>
          </Link>
        );
      })}
    </span>
  );
}
