import type { Metadata } from "next";
import { COMPANY } from "@/content/company";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && configured.startsWith("http")) {
    return configured.replace(/\/+$/, "");
  }
  return "https://www.digitalbricksvfx.com";
}

export function isIndexingAllowed(): boolean {
  if (process.env.ALLOW_INDEXING === "false") return false;
  if (process.env.VERCEL_ENV === "preview") return false;
  return true;
}

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/videos/showreel-2022.webp",
}: PageMetaOptions): Metadata {
  const baseUrl = getSiteUrl();
  const canonicalUrl = `${baseUrl}${path === "/" ? "" : path}`;
  const robotsAllowed = isIndexingAllowed();

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: robotsAllowed
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: COMPANY.brandName,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: image.startsWith("http") ? image : `${baseUrl}${image}`,
          width: 1280,
          height: 720,
          alt: `${COMPANY.brandName} — Visual Effects & Creative Production Studio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.startsWith("http") ? image : `${baseUrl}${image}`],
    },
  };
}

export function buildOrganizationJsonLd() {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.legalName,
    alternateName: COMPANY.brandName,
    url: baseUrl,
    logo: `${baseUrl}/brand/digibricks-mark.png`,
    foundingDate: "2009",
    email: COMPANY.contacts.production.email,
    telephone: COMPANY.contacts.production.phoneRaw,
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: COMPANY.offices.kochi.street,
        addressLocality: "Kochi",
        addressRegion: "Kerala",
        postalCode: "682021",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        streetAddress: COMPANY.offices.palakkad.street,
        addressLocality: "Kanjikode, Palakkad",
        addressRegion: "Kerala",
        postalCode: "678621",
        addressCountry: "IN",
      },
    ],
    sameAs: COMPANY.socials.map((s) => s.url),
  };
}
