import type { Metadata } from "next";
import "../globals.css";
import { en } from "@/dictionaries/en";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...en.metadata });

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
