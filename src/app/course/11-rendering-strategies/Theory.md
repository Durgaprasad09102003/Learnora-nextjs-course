## Why this matters

Explain CSR and distinguish dynamic rendering from static rendering. First review **Client Components**.

A newspaper has a printed edition and live ticker. Pages getStaticProps and getServerSideProps do not run in app. Compare the timestamps in production. Cache Components can combine a prerendered shell and suspended request content when enabled.

## Concepts in practice

- **CSR** builds a view in the browser.
- **dynamic rendering** waits for a request.
- **static rendering** reuses precomputed output.
- **ISR** regenerates stale static output.
- **streaming** sends ready sections first.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/render) and compare its first render with a reload. Record what changes.

**Summary** — CSR builds a view in the browser. Remember that streaming sends ready sections first.

## Trace the implementation

Open **src/app/render/isr/page.tsx**. Check timestamps using a production build. The first request after expiry can still return stale content while regeneration runs.

### Guided experiment

Revalidation interval — begin with **60**. Expect 60000 ms. Change one input, predict the next render and compare it with the result.

1. Convert seconds to minutes.
2. Reject nonpositive intervals.
