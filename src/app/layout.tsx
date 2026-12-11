import type { Metadata } from "next";
import { pageMetadata, siteUrl } from "@/data/site-metadata";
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
  metadataBase: new URL(siteUrl),
  ...pageMetadata("/", "Nyota Springs | Maasai Mara", "A quiet safari experience in the Maasai Mara."),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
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
