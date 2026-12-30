import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { getDictionary } from "@/dictionaries/get-dictionary";
import { Locale } from "@/i18n-config";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return pageMetadata({ ...dictionary.metadata, lang });
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);

  return (
    <main className="flex min-h-screen flex-col bg-background selection:bg-primary/20">
      <Hero dictionary={dictionary} lang={lang as Locale} />
    </main>
  );
}
