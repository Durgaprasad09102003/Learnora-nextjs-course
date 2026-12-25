## Why this matters

Explain global CSS and distinguish CSS Module from flex. First review **Rendering strategies**.

Design tokens are shared paint swatches. Use variables for theme colors and select complete class strings conditionally so Tailwind can discover them. Resize the landing page and toggle dark mode.

## Concepts in practice

- **global CSS** applies across routes.
- **CSS Module** scopes class names to imports.
- **flex** aligns a row or column.
- **grid** aligns cells across two axes.
- **md prefix** applies utilities at a minimum breakpoint.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/landing) and compare its first render with a reload. Record what changes.

**Summary** — global CSS applies across routes. Remember that md prefix applies utilities at a minimum breakpoint.

## Trace the implementation

Open **src/app/(website)/landing/page.tsx**. Rem-based media queries depend on browser defaults. Here 768 assumes 16px per rem. Avoid constructing partial utility names dynamically.

### Guided experiment

Responsive breakpoint — begin with **800**. Expect Two columns. Change one input, predict the next render and compare it with the result.

1. Move the breakpoint to 1024.
2. Add a third column at 1280.
