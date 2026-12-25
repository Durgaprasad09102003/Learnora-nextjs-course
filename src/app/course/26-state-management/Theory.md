## Why this matters

Explain useState and distinguish Context from useReducer. First review **SEO and metadata**.

Different notebooks serve different teams. Use URLs for shareable filters and keep database truth on the server. Create stores inside providers for request isolation. Restore local storage after hydration.

## Concepts in practice

- **useState** holds component data.
- **Context** passes values down a subtree.
- **useReducer** computes state from actions.
- **Redux Toolkit** builds stores and slices.
- **Zustand** subscribes to lightweight stores.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/cart) and compare its first render with a reload. Record what changes.

**Summary** — useState holds component data. Remember that Zustand subscribes to lightweight stores.

## Trace the implementation

Open **src/store/basket.ts**. Creating a module-level mutable store risks leaking state between requests. Each provider owns its store instance.

### Guided experiment

Cart reducer — begin with **add,add,remove**. Expect 1. Change one input, predict the next render and compare it with the result.

1. Count add events only.
2. List unique item ids.
