import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/dictionaries/get-dictionary";
import { Locale } from "@/i18n-config";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const { kenottes } = await getDictionary(lang as Locale);
  return pageMetadata({ title: kenottes.meta_title, description: kenottes.meta_description, lang, path: "/kenottes" });
}

/** Default protocol of the app: 30 seconds per zone, 10 seconds between two brushes. */
const ZONE_SECONDS = 30;
const TRANSITION_SECONDS = 10;
const brushes = [
  { key: "plate", zones: 8, color: "bg-[#1F5FA8] dark:bg-[#4A90E2]" },
  { key: "conique", zones: 4, color: "bg-[#8BC1FF] dark:bg-[#D6E4FF]" },
  { key: "toiture", zones: 8, color: "bg-[#4A90E2] dark:bg-[#2F6DB5]" },
] as const;
const totalZones = brushes.reduce((sum, brush) => sum + brush.zones, 0);
const totalSeconds = totalZones * ZONE_SECONDS + (brushes.length - 1) * TRANSITION_SECONDS;

const sources = {
  msd: "https://www.msdmanuals.com/fr/accueil/troubles-bucco-dentaires/parodontopathies/r%C3%A9cession-gingivale",
  ufsbd: "https://www.ufsbd.fr/wp-content/uploads/2023/11/2023-FICHE-CONSEIL-UFSBD-maladies-parodontales.pdf",
};

function formatDuration(seconds: number) {
  const rest = seconds % 60;
  return `${Math.floor(seconds / 60)} min${rest ? ` ${rest} s` : ""}`;
}

export default async function KenottesPage({ params }: Props) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  const t = dictionary.kenottes;
  const heading = "text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50";
  const body = "leading-relaxed text-zinc-600 dark:text-zinc-400";
  const sourceLink = "underline underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-200";

  return (
    <main className="min-h-screen bg-background py-20 selection:bg-primary/20">
      <div className="container mx-auto max-w-3xl px-6">
        <Link
          href={`/${lang}`}
          className="group mb-14 inline-flex items-center text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-300"
        >
          <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
          {dictionary.tools.back_home}
        </Link>

        <div className="flex items-center gap-3">
          <Image src="/images/kenottes.png" alt="" width={36} height={36} className="rounded-lg" />
          <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{dictionary.apps.kenottes}</h1>
        </div>
        <p className="mt-6 text-balance text-3xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
          {t.tagline}
        </p>
        <p className={`mt-5 max-w-2xl text-lg ${body}`}>{t.intro}</p>

        <section className="mt-16">
          <h2 className={heading}>{t.protocol_title}</h2>
          <p className={`mt-2 ${body}`}>{t.protocol_desc}</p>

          {/* One segment per zone to brush */}
          <div aria-hidden className="mt-8 flex gap-2">
            {brushes.map((brush) => (
              <div key={brush.key} className="flex gap-0.5" style={{ flex: brush.zones }}>
                {Array.from({ length: brush.zones }, (_, zone) => (
                  <span key={zone} className={`h-8 flex-1 first:rounded-l last:rounded-r ${brush.color}`} />
                ))}
              </div>
            ))}
          </div>

          <table className="mt-6 w-full text-left text-sm tabular-nums sm:text-base">
            <thead className="text-sm text-zinc-500 dark:text-zinc-400">
              <tr className="border-b border-zinc-300 dark:border-zinc-700">
                <th scope="col" className="py-3 pr-3 font-medium">{t.columns.brush}</th>
                <th scope="col" className="py-3 pr-3 font-medium">{t.columns.area}</th>
                <th scope="col" className="py-3 pr-3 text-right font-medium">{t.columns.zones}</th>
                <th scope="col" className="py-3 text-right font-medium">{t.columns.duration}</th>
              </tr>
            </thead>
            <tbody className="text-zinc-600 dark:text-zinc-400">
              {brushes.map((brush) => (
                <tr key={brush.key} className="border-b border-zinc-200 dark:border-zinc-800">
                  <th scope="row" className="py-3 pr-3 font-medium text-zinc-900 dark:text-zinc-50">
                    <span aria-hidden className={`mr-2.5 inline-block h-2.5 w-2.5 rounded-sm ${brush.color}`} />
                    {t.brushes[brush.key].name}
                  </th>
                  <td className="py-3 pr-3">{t.brushes[brush.key].area}</td>
                  <td className="py-3 pr-3 text-right">{brush.zones}</td>
                  <td className="whitespace-nowrap py-3 text-right">{formatDuration(brush.zones * ZONE_SECONDS)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="font-medium text-zinc-900 dark:text-zinc-50">
              <tr>
                <th scope="row" colSpan={2} className="py-3 pr-3 font-medium">{t.total}</th>
                <td className="py-3 pr-3 text-right">{totalZones}</td>
                <td className="whitespace-nowrap py-3 text-right">{formatDuration(totalSeconds)}</td>
              </tr>
            </tfoot>
          </table>
        </section>

        <section className="mt-16">
          <h2 className={heading}>{t.tracking_title}</h2>
          <dl className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
            {t.tracking.map((item) => (
              <div key={item.name} className="py-4 sm:grid sm:grid-cols-[9rem_1fr]">
                <dt className="font-medium text-zinc-900 dark:text-zinc-50">{item.name}</dt>
                <dd className={body}>{item.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16">
          <h2 className={heading}>{t.condition_title}</h2>
          <p className={`mt-3 max-w-2xl ${body}`}>{t.condition_desc}</p>
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
            {t.sources}{" "}
            <a href={sources.msd} target="_blank" rel="noreferrer" className={sourceLink}>{t.source_msd}</a>
            {", "}
            <a href={sources.ufsbd} target="_blank" rel="noreferrer" className={sourceLink}>{t.source_ufsbd}</a>
          </p>
        </section>

        <div className="mt-16 max-w-2xl space-y-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          <p>{t.availability}</p>
          <p>{t.disclaimer}</p>
        </div>
      </div>
    </main>
  );
}
