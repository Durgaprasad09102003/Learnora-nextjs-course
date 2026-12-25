## Why this matters

Explain use client and distinguish hydration from useState. First review **Server Components**.

A printed keypad gains wiring. Client Components can be prerendered on the server during initial load. Keep initial values deterministic and read window after mounting. Pass serializable data across boundaries.

## Concepts in practice

- **use client** marks a browser entry boundary.
- **hydration** attaches React behavior to initial HTML.
- **useState** retains local values between renders.
- **event handler** responds to a user interaction.
- **effect** synchronizes with an external system after commit.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/course/10-client-components) and compare its first render with a reload. Record what changes.

**Summary** — use client marks a browser entry boundary. Remember that effect synchronizes with an external system after commit.

## Trace the implementation

Open **src/app/course/10-client-components/examples/Example01.tsx**. The use client boundary allows events and useState. The updater receives the latest count, so queued changes compose correctly. Reset replaces state directly. Reading localStorage during initial render can break hydration.

### Guided experiment

Live filter — begin with **pe**. Expect Pen, Pencil. Change one input, predict the next render and compare it with the result.

1. Match only prefixes.
2. Show an empty-state message when nothing matches.
