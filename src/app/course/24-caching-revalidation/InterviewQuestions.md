### What role does memoization play?

It deduplicates matching reads in one render. Compare this with force-cache, which opts fetch into reuse.

### What role does force-cache play?

It opts fetch into reuse. Compare this with no-store, which requests fresh data.

### What role does no-store play?

It requests fresh data. Compare this with revalidatePath, which invalidates a route.

### What role does revalidatePath play?

It invalidates a route. Compare this with revalidateTag, which marks tagged data stale with a profile.

### What role does revalidateTag play?

It marks tagged data stale with a profile. Compare this with memoization, which deduplicates matching reads in one render.
