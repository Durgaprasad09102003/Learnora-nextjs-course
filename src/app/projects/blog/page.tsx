import { posts } from "@/data/posts";
import Link from "next/link";
export default function Blog() {
  return (
    <>
      <h1>Field notes</h1>
      {posts.map((x) => (
        <Link className="card" href={"/projects/blog/" + x.slug} key={x.slug}>
          {x.title}
        </Link>
      ))}
    </>
  );
}
