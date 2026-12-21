import type { Metadata } from "next";
import { site } from "@/content/site";

// Search and link-preview metadata shared by every page.
// Pages call pageMetadata(); the root layout uses siteMetadata and organizationJsonLd.

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteDescription =
  "Western Sunstang is Western University's student-led solar car team in London, Ontario. We design, build and race solar electric vehicles in the Formula Sun Grand Prix and American Solar Challenge.";

const ogImage = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: site.fullName };
const twitterImage = { url: "/twitter-image.jpg", width: 1200, height: 630, alt: ogImage.alt };

const keywords = [
  "Western Sunstang",
  "Sunstang",
  "Sunstang solar car",
  "Western University solar car",
  "UWO solar car",
  "Western Engineering",
  "Western Engineering design team",
  "student design team",
  "solar car team",
  "solar electric vehicle",
  "London Ontario",
  "Formula Sun Grand Prix",
  "American Solar Challenge",
];

/** Root defaults, set once in app/layout.tsx. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.fullName} | Western University`, template: `%s | ${site.name}` },
  description: siteDescription,
  applicationName: site.name,
  keywords,
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  publisher: site.university,
  category: "education",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    siteName: site.name,
    title: site.fullName,
    description: siteDescription,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: site.fullName, description: siteDescription, images: [twitterImage] },
  // Indexing stays off until a real deployed URL is configured.
  robots: {
    index: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
    follow: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
    googleBot: { index: Boolean(process.env.NEXT_PUBLIC_SITE_URL), "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { email: false, address: false, telephone: false },
};

/**
 * Metadata for one page: its title, description, canonical URL and matching
 * share previews. Next.js replaces (not merges) openGraph per page, so each
 * page needs the full set or it would show the home page's preview text.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_CA",
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [twitterImage] },
  };
}

const sameAs = [site.links.instagram, site.links.linkedin].filter((url): url is string => Boolean(url));

/** schema.org data so search engines know who the team is (rendered in app/layout.tsx). */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: site.fullName,
      alternateName: [site.name, "Sunstang", "Sunstang Solar Car"],
      url: siteUrl,
      logo: `${siteUrl}/brand/sunstang-logo.png`,
      image: `${siteUrl}/opengraph-image.jpg`,
      description: siteDescription,
      foundingDate: String(site.founded),
      ...(site.links.sponsorshipEmail ? { email: site.links.sponsorshipEmail } : {}),
      address: { "@type": "PostalAddress", addressLocality: "London", addressRegion: "ON", addressCountry: "CA" },
      parentOrganization: { "@type": "CollegeOrUniversity", name: site.university, url: "https://www.uwo.ca/" },
      knowsAbout: ["Solar cars", "Electric vehicles", "Automotive engineering", ...site.competitions.map((c) => c.name)],
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.fullName,
      alternateName: site.name,
      inLanguage: "en-CA",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

/** JSON for a <script type="application/ld+json">, with "<" escaped so it can't close the tag. */
export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
