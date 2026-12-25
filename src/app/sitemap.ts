import { base, posts } from "@/data/posts";
import rows from "@/data/courseData";
export default function sitemap() {
  return [
    "",
    "/course",
    "/projects/blog",
    ...posts.map((x) => "/projects/blog/" + x.slug),
    ...rows.map((x) => "/course/" + x.slug),
  ].map((path) => ({ url: base + path }));
}
