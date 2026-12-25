### What role does Suspense play?

It shows fallback while a descendant suspends. Compare this with loading.tsx, which wraps a route segment in pending UI.

### What role does loading.tsx play?

It wraps a route segment in pending UI. Compare this with error.tsx, which catches nested rendering failures.

### What role does error.tsx play?

It catches nested rendering failures. Compare this with reset, which retries a failed boundary.

### What role does reset play?

It retries a failed boundary. Compare this with notFound, which selects missing resource UI.

### What role does notFound play?

It selects missing resource UI. Compare this with Suspense, which shows fallback while a descendant suspends.
