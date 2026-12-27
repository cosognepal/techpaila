import type { Metadata } from "next";
import { LOGO_ICON_URL } from "@/lib/assets";

/** Set `NEXT_PUBLIC_SITE_URL` in production for canonical URLs, sitemap, and Open Graph. */
export function getSiteUrl(): URL {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) {
    return new URL(fromEnv.endsWith("/") ? fromEnv : `${fromEnv}/`);
  }
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercelHost) {
    return new URL(`https://${vercelHost.replace(/^https?:\/\//, "")}/`);
  }
  return new URL("http://localhost:3000/");
}

export const SITE_NAME = "TechPaila";
export const ORGANIZATION_NAME = "Cosog Nepal";
export const ORGANIZATION_URL = "https://cosognepal.org/";
export const GUIDE_BLOG_URL =
  "https://blog.cosognepal.org/how-to-use-techpaila-finding-technical-schools-in-nepal";

export const SEO_KEYWORDS: string[] = [
  "TechPaila",
  "टेकपाइला",
  "technical schools Nepal",
  "vocational schools Nepal",
  "government technical school",
  "TSLC Nepal",
  "CTEVT schools",
  "technical education grade 9 12",
  "प्राविधिक विद्यालय नेपाल",
  "व्यावसायिक शिक्षा",
  "computer engineering school Nepal",
  "civil engineering school Nepal",
  "find school near me Nepal",
  "interactive map schools Nepal",
  "Cosog Nepal",
  "agriculture technical school",
  "plant science school Nepal",
];

const DEFAULT_TITLE =
  "TechPaila — Find government technical & vocational schools in Nepal";

const DEFAULT_DESCRIPTION =
  "Free bilingual map of 537 government secondary schools in Nepal that offer technical and vocational programs (grades 9–12). Search by province, district, municipality, or program—computer, civil, electrical engineering, agriculture, animal and plant science, music. No account needed. A Cosog Nepal project.";

export function buildRootMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const ogImage = new URL(LOGO_ICON_URL, siteUrl).toString();

  return {
    metadataBase: siteUrl,
    title: {
      default: DEFAULT_TITLE,
      template: `%s · ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    keywords: SEO_KEYWORDS,
    applicationName: SITE_NAME,
    category: "education",
    creator: ORGANIZATION_NAME,
    publisher: ORGANIZATION_NAME,
    authors: [{ name: ORGANIZATION_NAME, url: ORGANIZATION_URL }],
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [{ url: LOGO_ICON_URL, type: "image/svg+xml" }],
      apple: [{ url: LOGO_ICON_URL, type: "image/svg+xml" }],
      shortcut: LOGO_ICON_URL,
    },
    openGraph: {
      type: "website",
      url: "/",
      siteName: SITE_NAME,
      locale: "ne_NP",
      alternateLocale: ["en_US"],
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      images: [
        {
          url: ogImage,
          width: 240,
          height: 240,
          alt: `${SITE_NAME} logo`,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      images: [ogImage],
    },
    other: {
      "geo.region": "NP",
      "geo.placename": "Nepal",
    },
  };
}