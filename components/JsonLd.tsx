import { buildJsonLdGraph } from "@/lib/seo/json-ld";

export default function JsonLd() {
  const graph = buildJsonLdGraph();
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}