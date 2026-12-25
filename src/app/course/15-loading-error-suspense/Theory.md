## Why this matters

Explain Suspense and distinguish loading.tsx from error.tsx. First review **Fetching data**.

A departures board fills one flight at a time. Skeletons reserve space during streaming. Empty results are successful responses. Throw unexpected failures and offer recovery. global-error needs its own html and body.

## Concepts in practice

- **Suspense** shows fallback while a descendant suspends.
- **loading.tsx** wraps a route segment in pending UI.
- **error.tsx** catches nested rendering failures.
- **reset** retries a failed boundary.
- **notFound** selects missing resource UI.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/states) and compare its first render with a reload. Record what changes.

**Summary** — Suspense shows fallback while a descendant suspends. Remember that notFound selects missing resource UI.

## Trace the implementation

Open **src/app/states/page.tsx**. A rejected promise is a failure. An empty array is valid data. Keep failure recovery separate from the empty-state call to action.

### Guided experiment

Empty state — begin with **Ada,Lin**. Expect Ada · Lin. Change one input, predict the next render and compare it with the result.

1. Ignore whitespace-only rows.
2. Show a loading label for pending.
