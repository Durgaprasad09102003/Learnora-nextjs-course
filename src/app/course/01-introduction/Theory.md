## Why this matters

Explain React library and distinguish Next.js framework from SPA. First review **Basic HTML and JavaScript**.

A restaurant can print menus ahead or write specials on demand. Pages Router uses pages/index and page data functions. App Router uses app/page and Server Components. A frontend calls services while full-stack code can implement both sides. Server features add hosting constraints.

## Concepts in practice

- **React library** describes UI through components.
- **Next.js framework** adds routing, bundling and server execution.
- **SPA** changes views without replacing the whole document.
- **SSR** produces HTML on request.
- **SSG** prepares reusable HTML ahead of time.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/) and compare its first render with a reload. Record what changes.

**Summary** — React library describes UI through components. Remember that SSG prepares reusable HTML ahead of time.

## Trace the implementation

Open **src/app/course/01-introduction/examples/Example01.tsx**. Use a Server Component for static greetings. Move only the interactive field into the client bundle. A raw event handler in a server file fails compilation.

### Guided experiment

Greeting — begin with **Ada**. Expect Hello Ada!. Change one input, predict the next render and compare it with the result.

1. Default a blank name to Guest.
2. Convert the greeting to uppercase.
