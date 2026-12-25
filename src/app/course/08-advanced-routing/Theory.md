## Why this matters

Explain @modal and distinguish (.)photo from default.tsx. First review **Dynamic routes**.

A gallery overlays a magnifier on a wall. Soft navigation can keep the gallery mounted. Reload the nested photo URL for its standalone page. Count URL segments rather than slot folders for interception.

## Concepts in practice

- **@modal** names a parallel slot.
- **(.)photo** intercepts a sibling segment.
- **default.tsx** provides a hard-load fallback.
- **router.back** returns to the previous history entry.
- **route group** keeps organization out of the URL.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/gallery) and compare its first render with a reload. Record what changes.

**Summary** — @modal names a parallel slot. Remember that route group keeps organization out of the URL.

## Trace the implementation

Open **src/app/gallery/@modal/(.)photo/[id]/page.tsx**. Reloading the intercepted address renders the full page. Missing slot defaults can cause a 404 during direct navigation.

### Guided experiment

Photo segments — begin with **gallery/photo/2**. Expect 2. Change one input, predict the next render and compare it with the result.

1. Construct a photo URL from a single id.
2. Recognize a named slot.
