## Why this matters

Explain bcrypt and distinguish session from HttpOnly. First review **Student CRUD**.

A desk issues temporary visitor passes. Auth.js offers provider adapters. Here credentials are compared on the server. Google client ID identifies an app and the secret stays server-side. Match callback URLs exactly. Invalidate sessions on logout.

## Concepts in practice

- **bcrypt** hashes passwords with a salt.
- **session** associates requests with an identity.
- **HttpOnly** blocks script reads of a cookie.
- **JWT** carries verifiable claims.
- **OAuth** delegates access to a provider.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/login) and compare its first render with a reload. Record what changes.

**Summary** — bcrypt hashes passwords with a salt. Remember that OAuth delegates access to a provider.

## Trace the implementation

Open **src/lib/auth.ts**. Use synthetic text only. Character count and UTF-8 byte count differ. Cookies hold an opaque token and the database holds its digest.

### Guided experiment

Password byte count — begin with **sample text**. Expect 11 bytes. Change one input, predict the next render and compare it with the result.

1. Flag a sample over the bcrypt byte limit.
2. Check minimum sample length.
