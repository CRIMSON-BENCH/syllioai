import { MetadataRoute } from "next";

// Per-page `noindex` (set in each route's metadata) is what keeps doorway/thin pages
// out of the index — see SEO-CONTENT-PLAYBOOK §5. robots.txt stays open so crawlers can
// reach the strong pages and read the noindex signal on the rest.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.syllioai.com/sitemap.xml",
    host: "https://www.syllioai.com",
  };
}
