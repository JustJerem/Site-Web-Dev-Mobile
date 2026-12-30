import Link from "next/link";
import { LanguageRedirect } from "@/components/language-redirect";
import { content } from "@/data/content";
import { en } from "@/dictionaries/en";
import { fr } from "@/dictionaries/fr";

/** Only seen for an instant by visitors, but it is what robots without JavaScript read. */
export default function RootPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center font-light">
      <LanguageRedirect />
      <h1 className="text-3xl tracking-tight">{content.personal.name}</h1>
      <p>
        <Link href="/fr" lang="fr" className="underline underline-offset-4">{fr.hero.freelance_role}</Link>
        {" · "}
        <Link href="/en" lang="en" className="underline underline-offset-4">{en.hero.freelance_role}</Link>
      </p>
    </main>
  );
}
