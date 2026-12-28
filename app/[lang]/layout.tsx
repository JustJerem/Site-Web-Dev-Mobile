import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { AudienceNotice, AudienceScript } from "@/components/audience";
import { getDictionary } from "@/dictionaries/get-dictionary";
import { i18n, type Locale } from "@/i18n-config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jérémie Guillot | Freelance Mobile Developer",
  description: "Portfolio of Jérémie Guillot, Freelance Mobile Developer.",
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang as Locale);
  return (
    <html lang={lang}>
      <head>
        <AudienceScript lang={lang} />
      </head>
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
        <AudienceNotice dictionary={dictionary} lang={lang} />
      </body>
    </html>
  );
}
