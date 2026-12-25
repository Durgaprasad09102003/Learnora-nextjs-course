# Learnora — Next.js Masterclass

Learn. Build. Grow. Master Next.js. Build Beyond the Frontend.

Start at /course, follow the five modules and use the file paths beside each preview. The goal is to understand routing, server boundaries, forms, data ownership and release workflows by changing working examples. Use COURSE_GUIDE.md for assignments, INSTRUCTOR_GUIDE.md for two-hour classes, COMMANDS.md for commands and TROUBLESHOOTING.md for common failures.

## Quick start

Install Node.js 22.20+ with npm. In this repository run

    node -v
    npm -v
    npm ci
    npm run dev

Open http://localhost:3000. Node runs JavaScript outside the browser. npm installs the lockfile and runs scripts. npx executes package tools. To reproduce only the starter in a different parent folder run

    npx create-next-app@latest learnora-nextjs-course --ts --eslint --tailwind --src-dir --app --import-alias "@/*" --use-npm
    cd learnora-nextjs-course
    npm run dev

TypeScript checks contracts, ESLint flags risky code, Tailwind provides utilities, src separates code from tooling, App Router maps files to URLs, @/* resolves below src, and npm creates the lockfile. Scaffolding creates starter files only. Install this repository to get the lessons. Use npm install package-name when adding dependencies and npm uninstall package-name when removing them. Avoid running the scaffold over an existing checkout.

## File tour

- Generated starter files include package.json (scripts and ranges), package-lock.json (exact dependency graph), tsconfig.json (type checks and aliases), next.config.ts (compiler and images), eslint.config.mjs (lint rules), .gitignore (excluded secrets and output), public (URL-root assets), src/app/layout.tsx (document), page.tsx (home) and globals.css (Tailwind and tokens). This scaffold uses @tailwindcss/turbopack. A PostCSS-based starter uses postcss.config.mjs to register CSS plugins instead.
- npm creates node_modules. Next regenerates next-env.d.ts and .next (route types, caches and build artifacts). Keep these out of Git.
- Course-authored source includes src/app/course/NN-topic (theory, quiz, exercises, solutions and executable examples), src/components (course UI), src/data (outline and fixtures), src/actions (server mutations), src/lib (auth, mail and validation), src/models and src/services (Mongoose and local persistence), src/store (Redux Toolkit and Zustand), src/app/api (HTTP), src/app/projects (mini apps), src/app/shop and admin (capstone), tests (Vitest, Testing Library and Playwright). Use git ls-files --cached --others --exclude-standard to inventory the tree.
- React and TSX render HTML. Lucide supplies icons. React Hook Form integrates Zod. Fetch and Axios demonstrate HTTP. bcryptjs hashes passwords, jose verifies Google tokens and Nodemailer delivers email. The custom session implementation uses opaque random cookies. next-auth is an optional discussion topic.

## Local classroom

Default DEMO_MODE=true uses a single Node process with JSON in .learnora. Use synthetic data only. Anonymous students share a roster. Login scopes new rows to the account. The email demo prints codes to the server console. Never host this mode publicly or use real credentials. Local storage retains theme, completed lessons, tasks, notes, expenses and device-only links. Checkout is a simulation. No payment provider is contacted.

Copy .env.example to .env.local (PowerShell Copy-Item .env.example .env.local). Set ADMIN_EMAIL to a classroom address before registering it. Restart dev. Visit /register with a unique 12+ character password, /verify-email with the terminal code, then /login. Visit /admin and /shop. Reset using /forgot-password then /reset-password. A new login replaces the previous session. /upload previews local photos without an account. Google and remote uploads need credentials. Never publish .env.local, logs, test artifacts or .learnora files. Inspect git status before staging.

## External configuration

Set DEMO_MODE=false to use persistent MongoDB and SMTP together. Use HTTPS for hosted cookies. APP_URL is the exact public origin without a trailing slash. Restart after edits. Only explicitly public build-time values may use NEXT_PUBLIC_. Never prefix secrets with it.

1. In Atlas create a project and cluster, add a least-privilege database user under Database Access, allow the application IP under Network Access, choose Connect → Drivers and copy the URI to MONGODB_URI. URL-encode the password and specify a database. Alternatively start a local MongoDB service and use mongodb://127.0.0.1:27017/learnora. New databases start empty. Add products as the verified admin.
2. Use SMTP_HOST, SMTP_PORT (465 TLS or 587 STARTTLS), SMTP_USER and SMTP_PASSWORD from the provider’s SMTP settings. Verify EMAIL_FROM with the provider. This mailbox receives contact messages.
3. In Google Cloud configure the consent screen, add test users, create a Web application OAuth client, register APP_URL/api/google and copy the ID and secret to AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET. Credential accounts and Google accounts with the same email cannot be linked here. AUTH_SECRET is reserved for an Auth.js exercise. Generate one using node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))". The opaque session implementation does not require this value.
4. Copy CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET from Cloudinary API keys. Upload a JPEG or PNG under 512 KiB. The server decodes and re-encodes images. The current profile image is replaced on upload. Use stable media URLs for products.
5. Before a public deployment replace process-local throttling with shared rate limits, harden abuse controls, review logging and session policy, add database pagination and test the real integrations. The labs are teaching code.

## Verification and release

    npm run lint
    npm run typecheck
    npm run test
    npx playwright install chromium
    npm run build
    npm run test:e2e
    npm run start

Playwright starts the production server on 3101 with isolated .learnora-test data. Keep that port free. Build after edits. Development uses hot reload, production serves a compiled snapshot. Check /course, /projects, /commands and /resources. See TROUBLESHOOTING.md for build, cookie and database errors.

Create an empty GitHub repo, inspect git status, stage reviewed files, commit and push using COMMANDS.md. Work on feature branches. Merge upstream changes, resolve conflict markers and rerun the checks. Import the repo in Vercel or Netlify with the Next.js framework preset, Node 22 and npm run build. Add server variables separately for preview and production, set DEMO_MODE=false and configure database connectivity. Use provider-generated DNS records for custom domains, wait for HTTPS, then update APP_URL and Google callback URLs. Inspect build logs for dependency failures and runtime logs for API failures. Roll back to a previous healthy deployment if smoke tests fail.

For self-hosting run npm ci, npm run build and npm run start behind an HTTPS reverse proxy. Retain the source files used by the lesson reader. A static export with output set to export needs a separate static subset. GitHub Pages serves files only, so request-time cookies, server actions, mutable APIs, sessions, ISR, dynamic rendering and default image optimization cannot run there. No production deployment is performed by these scripts.
