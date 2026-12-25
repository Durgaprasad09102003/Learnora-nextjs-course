## Why this matters

Explain next/image and distinguish sizes from remotePatterns. First review **Styling with Tailwind**.

Reserve frames before hanging artwork. Specify dimensions to avoid layout shifts. Images lazy load by default. Use next/font/local for local files or next/font/google at build time. SVG icons scale cleanly and app/icon.svg supplies a favicon.

## Concepts in practice

- **next/image** generates optimized image candidates.
- **sizes** describes rendered width.
- **remotePatterns** limits allowed remote sources.
- **next/font** self-hosts bundled fonts.
- **public** serves files from the URL root.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/gallery) and compare its first render with a reload. Record what changes.

**Summary** — next/image generates optimized image candidates. Remember that public serves files from the URL root.

## Trace the implementation

Open **src/app/gallery/page.tsx**. Width and height reserve the correct ratio. The sizes attribute tells the browser which width candidate is appropriate.

### Guided experiment

Aspect ratio — begin with **960**. Expect 600 px. Change one input, predict the next render and compare it with the result.

1. Calculate height for 16 to 9.
2. Compute a double-density candidate width.
