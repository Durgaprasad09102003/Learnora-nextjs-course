## Why this matters

Explain Node.js and distinguish npm from npx. First review **Introduction to Next.js**.

A workshop keeps tools separate from blueprints. Install Node 22 LTS with npm and reopen the terminal. Check versions before scaffolding. Development recompiles edits while start serves the last production build. See README for the file tour.

## Concepts in practice

- **Node.js** executes JavaScript outside the browser.
- **npm** installs dependencies and runs scripts.
- **npx** runs a package executable.
- **@/ alias** resolves imports from src in this project.
- **.env.local** holds machine-specific configuration.

## Lab

Run **npm run dev** from the package directory. Open [the working demonstration](/commands) and compare its first render with a reload. Record what changes.

**Summary** — Node.js executes JavaScript outside the browser. Remember that .env.local holds machine-specific configuration.

## Trace the implementation

Open **src/app/course/02-environment-setup/examples/Example02.tsx**. The alias comes from tsconfig paths. A leading slash instead addresses the public web root and will bypass alias resolution.

### Guided experiment

Import alias — begin with **src/components/Navbar**. Expect @/components/Navbar. Change one input, predict the next render and compare it with the result.

1. Reverse an alias back to src.
2. Strip a trailing TSX extension.
