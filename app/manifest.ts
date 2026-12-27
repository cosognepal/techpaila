import type { MetadataRoute } from "next";
import { LOGO_ICON_URL } from "@/lib/assets";
import { SITE_NAME } from "@/lib/seo/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Nepal technical schools map`,
    short_name: SITE_NAME,
    description:
      "Find government technical and vocational schools across Nepal on an interactive map.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f0e8",
    theme_color: "#16457a",
    lang: "ne",
    icons: [
      {
        src: LOGO_ICON_URL,
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}