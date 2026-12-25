import { posts, base } from "@/data/posts";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string }> };
async function article({ params }: Props) {
  const { slug } = await params;
  return posts.find((x) => x.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const x = await article(props);
  return {
    title: x.title,
    description: x.text,
    alternates: { canonical: base + "/projects/blog/" + x.slug },
    openGraph: {
      title: x.title,
      type: "article",
      images: [base + "/images/1.png"],
    },
  };
}
export default async function Post(props: Props) {
  const x = await article(props);
  return (
    <article>
      <h1>{x.title}</h1>
      <p>{x.text}</p>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: x.title,
          }).replaceAll("<", "\\u003c"),
        }}
      />
    </article>
  );
}
