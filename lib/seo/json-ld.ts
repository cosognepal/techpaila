import {
  getSiteUrl,
  GUIDE_BLOG_URL,
  ORGANIZATION_NAME,
  ORGANIZATION_URL,
  SITE_NAME,
} from "@/lib/seo/site";

export function buildJsonLdGraph(): Record<string, unknown> {
  const siteUrl = getSiteUrl().href.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${ORGANIZATION_URL}#organization`,
        name: ORGANIZATION_NAME,
        url: ORGANIZATION_URL,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: SITE_NAME,
        alternateName: [
          "टेकपाइला",
          "Tech Paila",
          "Nepal technical schools map",
          "Nepal vocational school finder",
        ],
        description:
          "Interactive map to find government technical and vocational secondary schools across Nepal.",
        inLanguage: ["ne-NP", "en"],
        publisher: { "@id": `${ORGANIZATION_URL}#organization` },
      },
      {
        "@type": "WebApplication",
        "@id": `${siteUrl}/#app`,
        name: SITE_NAME,
        url: siteUrl,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "NPR",
        },
        inLanguage: ["ne-NP", "en"],
        featureList: [
          "Interactive Nepal map by province, district, and municipality",
          "List of 537 government technical schools",
          "Program filters: computer engineering, civil, electrical, agriculture, and more",
          "Find a School recommendations by location",
          "Bilingual English and Nepali interface",
        ],
        isPartOf: { "@id": `${siteUrl}/#website` },
        publisher: { "@id": `${ORGANIZATION_URL}#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "How do I find technical schools near me in Nepal?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Open TechPaila, choose your province, district, and municipality on the map, or use Find a School to pick a program and share your location (or select a district). The list and map show government schools offering technical streams in grades 9–12.",
            },
          },
          {
            "@type": "Question",
            name: "Which programs can I search for on TechPaila?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can filter schools by programs such as Computer Engineering, Civil Engineering, Electrical Engineering, Agriculture, Animal Science, Plant Science, and Music—subjects commonly offered in Nepal’s government technical secondary schools.",
            },
          },
          {
            "@type": "Question",
            name: "Is TechPaila free? Do I need an account?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "TechPaila is free to use and does not require creating an account. It maps government technical and vocational schools published in official program listings.",
            },
          },
          {
            "@type": "Question",
            name: "Can I use TechPaila in Nepali?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Switch the interface to Nepali with the ने button. School names, places, and menus are available in both English and Nepali.",
            },
          },
        ],
      },
      {
        "@type": "HowTo",
        name: "How to use TechPaila to find technical schools in Nepal",
        description:
          "Step-by-step overview of the school map, filters, and Find a School tool.",
        url: GUIDE_BLOG_URL,
        inLanguage: "en",
        step: [
          {
            "@type": "HowToStep",
            name: "Open the map",
            text: "Browse all of Nepal or zoom in with the province, district, and municipality menus.",
          },
          {
            "@type": "HowToStep",
            name: "Filter schools",
            text: "Search by school name or use the Program menu to see who teaches your subject.",
          },
          {
            "@type": "HowToStep",
            name: "Get suggestions",
            text: "Tap Find a School, choose a program, and allow location or pick a district for nearby results.",
          },
        ],
      },
    ],
  };
}