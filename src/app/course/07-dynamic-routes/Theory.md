## Why this matters

Explain [id] and distinguish [...slug] from [[...slug]]. First review **Navigation**.

A template prints one label per product. Await params in pages and generateMetadata. Validate identifiers before lookup. A catch-all provides an array while a single slug provides a string.

## Concepts in practice

- **[id]** matches a single segment.
- **[...slug]** requires one or more segments.
- **[[...slug]]** also accepts the base URL.
- **generateStaticParams** lists paths to build.
- **notFound** stops rendering a missing resource.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/products) and compare its first render with a reload. Record what changes.

**Summary** — [id] matches a single segment. Remember that notFound stops rendering a missing resource.

## Trace the implementation

Open **src/app/products/[id]/page.tsx**. Use notFound for unknown products. Returning an empty object can produce a misleading successful response.

### Guided experiment

Product lookup — begin with **1**. Expect Field kit. Change one input, predict the next render and compare it with the result.

1. Check whether a product identifier is a single digit from 1 to 3.
2. Encode a slug for a product URL.
