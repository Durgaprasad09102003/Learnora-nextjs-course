## Why this matters

Explain title and distinguish canonical from Open Graph. First review **Caching and revalidation**.

A catalogue card describes a book. Static metadata suits fixed pages. Await slugs in generateMetadata per article. robots controls crawling without securing data. Use article landmarks, descriptive links and alt text.

## Concepts in practice

- **title** labels the browser tab.
- **canonical** identifies a preferred URL.
- **Open Graph** describes social previews.
- **sitemap** lists discoverable URLs.
- **JSON-LD** provides machine-readable relationships.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/projects/blog) and compare its first render with a reload. Record what changes.

**Summary** — title labels the browser tab. Remember that JSON-LD provides machine-readable relationships.

## Trace the implementation

Open **src/app/projects/blog/[slug]/page.tsx**. Canonical URLs should identify the article without temporary tracking parameters. Escape less-than signs in JSON-LD before embedding.

### Guided experiment

Canonical path — begin with **First Post**. Expect /projects/blog/first-post. Change one input, predict the next render and compare it with the result.

1. Append a brand to a title.
2. Build an absolute URL on a fixed origin.
