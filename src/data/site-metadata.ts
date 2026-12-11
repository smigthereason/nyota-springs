import type { Metadata } from "next";

export const siteUrl = "https://nyotasprings.com";

const socialImage = {
  url: `${siteUrl}/nyota-social-preview-v2.png`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Nyota Springs cream NS monogram and terracotta star on forest green",
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = new URL(path, siteUrl).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Nyota Springs",
      title,
      description,
      url,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: socialImage.url, alt: socialImage.alt }],
    },
  };
}
