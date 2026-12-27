import Link from "next/link";
import {
  GUIDE_BLOG_URL,
  ORGANIZATION_NAME,
  ORGANIZATION_URL,
  SITE_NAME,
} from "@/lib/seo/site";

/**
 * Server-rendered copy so crawlers index common query variants (technical/vocational/TSLC, Nepali terms)
 * without blocking the map UI. Collapsed by default.
 */
export default function SeoDiscoverability() {
  return (
    <footer className="site-seo-footer">
      <details className="site-seo-details">
        <summary className="site-seo-summary">
          <span lang="ne">प्राविधिक विद्यालय खोज — {SITE_NAME}</span>
          <span className="site-seo-summary-sep" aria-hidden="true">
            ·
          </span>
          <span lang="en">About this school map</span>
        </summary>
        <div className="site-seo-body">
          <section lang="ne" aria-labelledby="seo-ne-heading">
            <h2 id="seo-ne-heading" className="site-seo-heading">
              नेपालका सरकारी प्राविधिक तथा व्यावसायिक विद्यालयहरू
            </h2>
            <p>
              {SITE_NAME} ले कक्षा ९ देखि १२ सम्म प्राविधिक तथा व्यावसायिक शिक्षा
              दिने सरकारी विद्यालयहरू नेपालको नक्सामा देखाउँछ। कम्प्युटर
              इन्जिनियरिङ, सिभिल, इलेक्ट्रिकल, कृषि प्राविधिक, पशु विज्ञान,
              वनस्पति विज्ञान, संगीत जस्ता कार्यक्रम अनुसार खोज्नुहोस् वा
              प्रदेश, जिल्ला र पालिका छानेर नजिकको विद्यालय पत्ता लगाउनुहोस्।
              खाता बिना निःशुल्क प्रयोग। यो {ORGANIZATION_NAME} को परियोजना हो।
            </p>
          </section>
          <section lang="en" aria-labelledby="seo-en-heading">
            <h2 id="seo-en-heading" className="site-seo-heading">
              Government technical &amp; vocational schools in Nepal
            </h2>
            <p>
              {SITE_NAME} is a free school finder and interactive map for
              students, parents, and teachers looking for government technical
              secondary schools (often called TSLC or technical streams in grades
              9–12). Filter by computer engineering, civil engineering,
              electrical engineering, agriculture, and other vocational
              programs—or use Find a School for location-based suggestions
              within your district and about 30&nbsp;km. Interface in English and
              Nepali.
            </p>
          </section>
          <p className="site-seo-links">
            <Link href={GUIDE_BLOG_URL} rel="noopener noreferrer">
              How-to guide
            </Link>
            {" · "}
            <Link href={ORGANIZATION_URL} rel="noopener noreferrer">
              {ORGANIZATION_NAME}
            </Link>
          </p>
        </div>
      </details>
    </footer>
  );
}