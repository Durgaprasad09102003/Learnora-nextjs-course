## Why this matters

Explain memoization and distinguish force-cache from no-store. First review **File uploads**.

A price board needs updating after a sale. HTTP Cache-Control governs browsers and shared caches. Router cache holds client segments while route cache stores rendered output. Specify fetch policy explicitly. With cacheComponents enabled use cache, cacheLife and cacheTag define scope, lifetime and labels. updateTag in actions expires immediately for read-your-writes.

## Concepts in practice

- **memoization** deduplicates matching reads in one render.
- **force-cache** opts fetch into reuse.
- **no-store** requests fresh data.
- **revalidatePath** invalidates a route.
- **revalidateTag** marks tagged data stale with a profile.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/cache) and compare its first render with a reload. Record what changes.

**Summary** — memoization deduplicates matching reads in one render. Remember that revalidateTag marks tagged data stale with a profile.

## Trace the implementation

Open **src/app/cache/page.tsx**. A stale entry can still be served during background regeneration. Never share a cached personalized result across users.

### Guided experiment

Cache age — begin with **75**. Expect Stale. Change one input, predict the next render and compare it with the result.

1. Compute remaining lifetime.
2. Build an item-specific cache tag.
