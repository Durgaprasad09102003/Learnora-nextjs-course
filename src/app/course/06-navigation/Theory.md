## Why this matters

Explain Link and distinguish router.push from router.replace. First review **Layouts and templates**.

A bookmark records both chapter and filter. Use next/link for destinations and useRouter after events. On the server redirect ends rendering and permanentRedirect signals a lasting move. Wrap query readers in Suspense for static pages.

## Concepts in practice

- **Link** prefetches eligible destinations in production.
- **router.push** adds browser history.
- **router.replace** changes the current history entry.
- **usePathname** reads the active path.
- **useSearchParams** reads query values.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/dashboard) and compare its first render with a reload. Record what changes.

**Summary** — Link prefetches eligible destinations in production. Remember that useSearchParams reads query values.

## Trace the implementation

Open **src/components/Navigate.tsx**. Do not concatenate raw input into a query. Ampersands can become new parameters. Compare push and replace with the Back button.

### Guided experiment

Query encoding — begin with **field kit**. Expect q=field+kit. Change one input, predict the next render and compare it with the result.

1. Generate a page parameter.
2. Read q from a query string with an empty fallback.
