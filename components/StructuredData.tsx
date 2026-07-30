import { homepageStructuredDataJson } from "@/lib/homepage-structured-data";

/**
 * Server-only homepage JSON-LD. Do not import into client components —
 * keeps structured data in the initial HTML and avoids hydration duplicates.
 */
export default function StructuredData() {
  const json = homepageStructuredDataJson();
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe; never interpolate untrusted strings here.
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
