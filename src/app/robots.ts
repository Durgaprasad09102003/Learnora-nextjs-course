import { base } from "@/data/posts";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/profile"] },
    sitemap: base + "/sitemap.xml",
  };
}
