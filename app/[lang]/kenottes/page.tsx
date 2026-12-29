import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/dictionaries/get-dictionary";
import { Locale } from "@/i18n-config";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const { kenottes } = await getDictionary(lang as Locale);
  return { title: kenottes.meta_title, description: kenottes.meta_description };
}

/** Same colours, and same default number of 30-second zones, as in the app. */
const brushes = [
  { key: "plate", zones: 8, color: "#4A90E2" },
  { key: "conique", zones: 4, color: "#4CAF50" },
  { key: "toiture", zones: 8, color: "#FF9800" },
] as const;

export default async function KenottesPage({ params }: Props) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  const t = dictionary.kenottes;

  return (
    <main className="min-h-screen bg-background py-20 selection:bg-primary/20">
      <div className="container mx-auto max-w-2xl px-6">
        <Link
          href={`/${lang}`}
          className="group mb-12 inline-flex items-center text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-300"
        >
          <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
          {dictionary.tools.back_home}
        </Link>

        <div className="mb-6 flex items-center gap-4">
          <Image
            src="/images/kenottes.png"
            alt=""
            width={64}
            height={64}
            className="rounded-2xl border border-black/10 shadow-sm"
          />
          <h1 className="text-3xl font-light tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            {dictionary.apps.kenottes}
          </h1>
        </div>

        <p className="text-2xl font-light leading-snug tracking-tight text-zinc-900 dark:text-zinc-50">
          {t.tagline}
        </p>
        <p className="mt-4 font-light leading-relaxed text-zinc-600 dark:text-zinc-400">{t.intro}</p>

        <h2 className="mt-14 text-xl font-medium text-zinc-900 dark:text-zinc-50">{t.routine_title}</h2>
        <p className="mt-2 font-light text-zinc-600 dark:text-zinc-400">{t.routine_desc}</p>

        {/* One bar per zone to brush */}
        <div aria-hidden className="mt-6 flex gap-3">
          {brushes.map((brush) => (
            <div key={brush.key} className="flex gap-1" style={{ flex: brush.zones }}>
              {Array.from({ length: brush.zones }, (_, zone) => (
                <span key={zone} className="h-3 flex-1 rounded-sm" style={{ backgroundColor: brush.color }} />
              ))}
            </div>
          ))}
        </div>

        <ol className="mt-6 space-y-5">
          {brushes.map((brush) => (
            <li key={brush.key} className="flex gap-3">
              <span
                aria-hidden
                className="mt-1.5 h-3 w-3 shrink-0 rounded-sm"
                style={{ backgroundColor: brush.color }}
              />
              <div>
                <h3 className="font-medium text-zinc-900 dark:text-zinc-50">{t.brushes[brush.key].name}</h3>
                <p className="font-light text-zinc-600 dark:text-zinc-400">{t.brushes[brush.key].desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <ul className="mt-14 list-disc space-y-2 pl-5 font-light text-zinc-600 marker:text-zinc-400 dark:text-zinc-400">
          {t.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <p className="mt-14 border-t border-zinc-200 pt-6 font-light text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          {t.availability}
        </p>
      </div>
    </main>
  );
}
