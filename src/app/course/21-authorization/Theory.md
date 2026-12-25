## Why this matters

Explain 401 and distinguish 403 from RBAC. First review **Authentication**.

A staff pass opens only assigned doors. Check sessions again in actions and APIs. A hidden menu is cosmetic. Next 16 uses proxy.ts for early routing. Read roles from trusted storage to respect revocation.

## Concepts in practice

- **401** requires authentication.
- **403** denies an identified caller.
- **RBAC** grants permissions by role.
- **ownership** limits records to a principal.
- **Proxy** can redirect before rendering.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/admin) and compare its first render with a reload. Record what changes.

**Summary** — 401 requires authentication. Remember that Proxy can redirect before rendering.

## Trace the implementation

Open **src/app/api/admin/route.ts**. This input demonstrates branching only. Obtain real identity from current on the server. Trusting a client role would allow privilege escalation.

### Guided experiment

Access decision — begin with **user**. Expect 403. Change one input, predict the next render and compare it with the result.

1. Show a sign-in prompt for missing identity.
2. Allow only the exact admin role.
