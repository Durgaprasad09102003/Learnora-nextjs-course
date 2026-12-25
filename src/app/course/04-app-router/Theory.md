## Why this matters

Explain page.tsx and distinguish layout.tsx from route.ts. First review **TypeScript essentials**.

A directory maps room numbers to doors. Nested folders add path segments. loading shows pending UI, error catches child failures, global-error replaces a failed root, not-found handles missing content, template remounts and default recovers unmatched slots.

## Concepts in practice

- **page.tsx** exposes UI at a segment.
- **layout.tsx** wraps child routes.
- **route.ts** handles HTTP methods.
- **route group** organizes folders without adding URL segments.
- **private folder** opts an underscore subtree out of routing.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/about) and compare its first render with a reload. Record what changes.

**Summary** — page.tsx exposes UI at a segment. Remember that private folder opts an underscore subtree out of routing.

## Trace the implementation

Open **src/app/(website)/about/page.tsx**. A folder alone is not a public page. Keep a page and a route handler at separate paths so that each URL has one response owner.

### Guided experiment

Route mapping — begin with **app/(site)/about/page.tsx**. Expect /about. Change one input, predict the next render and compare it with the result.

1. Detect a private folder.
2. Identify an HTTP handler by filename.
