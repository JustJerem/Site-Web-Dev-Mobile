import type { Dictionary } from "@/dictionaries/get-dictionary";
import { cn } from "@/lib/utils";

/**
 * Mesure d'audience : Umami, sans cookie. Script commun à tous les sites : dossier umami/ du dépôt Butterfly.
 */
export function AudienceScript({ lang }: { lang: string }) {
  return (
    <script
      defer
      src="https://stats.jeremieguillot.com/mesure.js"
      data-site="82eecdae-4e37-453e-8ced-fb294d1d5429"
      data-domaine="jeremieguillot.com"
      data-langue={lang}
    />
  );
}

export function AudienceNotice({ dictionary, lang }: { dictionary: Dictionary; lang: string }) {
  return (
    <footer className={cn("mx-auto px-6 pb-10", lang === "fr" ? "max-w-5xl" : "max-w-4xl")}>
      <p className="max-w-2xl text-xs font-light leading-relaxed text-zinc-500 dark:text-zinc-400">
        {dictionary.audience.notice}{" "}
        <a href="?notrack" className="underline underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-300">
          {dictionary.audience.refuse}
        </a>
      </p>
    </footer>
  );
}
