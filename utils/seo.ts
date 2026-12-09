import type { Metadata } from "next";
import {
  displayName,
  fullName,
  profileImageAlt,
  profiles,
  siteUrl,
} from "@/const/profile";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export const person = {
  "@type": "Person",
  "@id": absoluteUrl("/#person"),
  name: fullName,
  alternateName: [displayName, "Kimbohy"],
  url: absoluteUrl("/"),
  jobTitle: ["Full Stack Developer", "AI Engineer"],
  homeLocation: { "@type": "Country", name: "Madagascar" },
  sameAs: Object.values(profiles),
};

export const website = {
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  url: absoluteUrl("/"),
  name: `${displayName} Portfolio`,
  inLanguage: "en",
  publisher: { "@id": person["@id"] },
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  cover?: { url: string; alt: string },
): Metadata {
  const socialTitle =
    path === "/" ? `${fullName} | ${title}` : `${title} | ${displayName}`;
  const image = {
    width: 1200,
    height: 630,
    alt: cover?.alt ?? profileImageAlt,
  };
  return {
    title: path === "/" ? { absolute: socialTitle } : title,
    description,
    alternates: { canonical: path },
    robots: {
      index: true,
      follow: true,
      googleBot: { "max-image-preview": "large" },
    },
    openGraph: {
      type: path === "/" ? "profile" : "website",
      siteName: website.name,
      url: path,
      title: socialTitle,
      description,
      images: [{ ...image, url: cover?.url ?? "/opengraph-image" }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ ...image, url: cover?.url ?? "/twitter-image" }],
    },
  };
}
