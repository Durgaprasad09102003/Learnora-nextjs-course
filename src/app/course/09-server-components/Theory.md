## Why this matters

Explain Server Component and distinguish server-only from serialized props. First review **Advanced routing**.

A kitchen sends the dish without the equipment. App Router components default to server execution. Keep heavy libraries there to reduce browser downloads. Move handlers and browser APIs into small client leaves.

## Concepts in practice

- **Server Component** runs outside the browser.
- **server-only** blocks imports into client modules.
- **serialized props** cross the server to client boundary.
- **composition** passes rendered children through a client wrapper.
- **async component** can await a database query on the server.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/products) and compare its first render with a reload. Record what changes.

**Summary** — Server Component runs outside the browser. Remember that async component can await a database query on the server.

## Trace the implementation

Open **src/app/products/page.tsx**. Explicitly select public fields before serialization. This client exercise uses synthetic data. Real secrets must never cross the boundary.

### Guided experiment

Public product DTO — begin with **Lens,private-cost**. Expect Only the name appears. Change one input, predict the next render and compare it with the result.

1. Trim the public name.
2. Send only the number of rows.
