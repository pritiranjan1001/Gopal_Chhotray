import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HeaderFallback } from "@/components/layout/HeaderFallback";
import { SkipLink } from "@/components/layout/SkipLink";
import { site } from "@/config/site";
import { manrope, oriya } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name}, ${site.lifespan}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${oriya.variable} ${manrope.className}`}
    >
      <body className="flex min-h-screen flex-col">
        <SkipLink />
        <Suspense fallback={<HeaderFallback />}>
          <Header />
        </Suspense>
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
