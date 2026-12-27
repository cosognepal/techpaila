import type { Metadata } from "next";
import { Rubik, Open_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import SeoDiscoverability from "@/components/SeoDiscoverability";
import { LocaleProvider } from "@/components/LocaleProvider";
import { buildRootMetadata } from "@/lib/seo/site";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = buildRootMetadata();

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ne"
      className={`${rubik.variable} ${openSans.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd />
        <LocaleProvider>{children}</LocaleProvider>
        <SeoDiscoverability />
      </body>
    </html>
  );
}
