## Why this matters

Explain LCP and distinguish CLS from INP. First review **State management**.

An inspection checks both speed and locks. Profile with DevTools and Lighthouse. Split large client imports with dynamic, optimize images and fonts and move work to server components. memo skips stable props, useMemo caches computations and useCallback retains callbacks. Validate scalar filters, escape text, verify origins, limit requests and set headers. Test pure logic with Vitest, DOM with RTL and async routes with Playwright.

## Concepts in practice

- **LCP** measures main content load.
- **CLS** measures visual instability.
- **INP** measures interaction responsiveness.
- **XSS** injects executable markup.
- **CSRF** abuses ambient credentials.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/resources) and compare its first render with a reload. Record what changes.

**Summary** — LCP measures main content load. Remember that CSRF abuses ambient credentials.

## Trace the implementation

Open **src/components/Quiz.tsx**. Profile real user interactions and lab tests separately. One Lighthouse run cannot establish field performance.

### Guided experiment

Performance budget — begin with **2800**. Expect Investigate. Change one input, predict the next render and compare it with the result.

1. Convert milliseconds to seconds.
2. Check a local 150 KB bundle budget.
