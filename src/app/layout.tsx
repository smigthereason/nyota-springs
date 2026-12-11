import type { Metadata } from "next";
import type { ReactNode } from "react";
// Bundle font assets locally rather than fetching Google Fonts during compilation.
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource-variable/manrope";
import SpringFeedback from "@/components/layout/SpringFeedback";
import WeightedScroll from "@/components/layout/WeightedScroll";
import Header from "@/components/layout/Header";
import SiteFooter from "@/components/layout/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nyotasprings.com"),
  icons: { icon: "/brand/nyota-logo-cream.png" },
  title: "Nyota Springs | Maasai Mara",
  description: "A quiet safari experience in the Maasai Mara.",
  openGraph: { siteName: "Nyota Springs", type: "website", images: [process.env.NEXT_PUBLIC_NYOTA_HERO_IMAGE || "https://nyotasprings.com/wp-content/uploads/2026/09/IMG_4470.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <WeightedScroll />
        <SpringFeedback />
        <Header />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
