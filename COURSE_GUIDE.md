# Student plan

Complete each quiz at 4/5 or better. Explain answers aloud using InterviewQuestions.md. Grade working behavior 40%, tests 25%, accessibility 15%, explanation 20%.

## Foundations · 01-introduction — Introduction to Next.js

Explain React library and distinguish Next.js framework from SPA. Pages Router uses pages/index and page data functions. App Router uses app/page and Server Components. A frontend calls services while full-stack code can implement both sides. Server features add hosting constraints.

Assignment — Personalize the greeting and compare View Source with Elements.

## Foundations · 02-environment-setup — Environment setup

Explain Node.js and distinguish npm from npx. Install Node 22 LTS with npm and reopen the terminal. Check versions before scaffolding. Development recompiles edits while start serves the last production build. See README for the file tour.

Assignment — Add a private configuration flag and display only its presence.

## Foundations · 03-typescript — TypeScript essentials

Explain interface and distinguish union from generic. JavaScript runs after types are erased. TSX embeds markup in typed code. Parse API responses at runtime since static declarations cannot check incoming JSON.

Assignment — Model an optional student nickname and handle missing values.

## Foundations · 04-app-router — App Router

Explain page.tsx and distinguish layout.tsx from route.ts. Nested folders add path segments. loading shows pending UI, error catches child failures, global-error replaces a failed root, not-found handles missing content, template remounts and default recovers unmatched slots.

Assignment — Add a nested service page under the website group.

## Foundations · 05-layouts-templates — Layouts and templates

Explain root layout and distinguish nested layout from children. Place persistent controls in dashboard/layout and resettable controls in template. Separate root layouts in route groups require a full page load across roots.

Assignment — Move an input between layout and template and record its lifetime.

## Foundations · 06-navigation — Navigation

Explain Link and distinguish router.push from router.replace. Use next/link for destinations and useRouter after events. On the server redirect ends rendering and permanentRedirect signals a lasting move. Wrap query readers in Suspense for static pages.

Assignment — Build a sortable view with Back support.

## Foundations · 07-dynamic-routes — Dynamic routes

Explain [id] and distinguish [...slug] from [[...slug]]. Await params in pages and generateMetadata. Validate identifiers before lookup. A catch-all provides an array while a single slug provides a string.

Assignment — Add a third product and handle an unknown slug.

## Foundations · 08-advanced-routing — Advanced routing

Explain @modal and distinguish (.)photo from default.tsx. Soft navigation can keep the gallery mounted. Reload the nested photo URL for its standalone page. Count URL segments rather than slot folders for interception.

Assignment — Add a fourth image and test direct and intercepted visits.

## Components & rendering · 09-server-components — Server Components

Explain Server Component and distinguish server-only from serialized props. App Router components default to server execution. Keep heavy libraries there to reduce browser downloads. Move handlers and browser APIs into small client leaves.

Assignment — Render a price list without shipping the raw data module.

## Components & rendering · 10-client-components — Client Components

Explain use client and distinguish hydration from useState. Client Components can be prerendered on the server during initial load. Keep initial values deterministic and read window after mounting. Pass serializable data across boundaries.

Assignment — Combine a filter and a resettable quantity selector.

## Components & rendering · 11-rendering-strategies — Rendering strategies

Explain CSR and distinguish dynamic rendering from static rendering. Pages getStaticProps and getServerSideProps do not run in app. Compare the timestamps in production. Cache Components can combine a prerendered shell and suspended request content when enabled.

Assignment — Record three timestamps across rebuilds and reloads.

## Components & rendering · 12-styling — Styling with Tailwind

Explain global CSS and distinguish CSS Module from flex. Use variables for theme colors and select complete class strings conditionally so Tailwind can discover them. Resize the landing page and toggle dark mode.

Assignment — Build a three-card grid that stacks on mobile.

## Components & rendering · 13-images-fonts-assets — Images and fonts

Explain next/image and distinguish sizes from remotePatterns. Specify dimensions to avoid layout shifts. Images lazy load by default. Use next/font/local for local files or next/font/google at build time. SVG icons scale cleanly and app/icon.svg supplies a favicon.

Assignment — Measure transferred bytes at two widths.

## Components & rendering · 14-data-fetching — Fetching data

Explain await and distinguish Promise.all from AbortController. Server fetch keeps credentials private. Client requests need loading and cleanup. REST resources use URLs and verbs. Sequence dependent requests only and validate fallback data.

Assignment — Disconnect the network and label fallback results.

## Components & rendering · 15-loading-error-suspense — Suspense and recovery

Explain Suspense and distinguish loading.tsx from error.tsx. Skeletons reserve space during streaming. Empty results are successful responses. Throw unexpected failures and offer recovery. global-error needs its own html and body.

Assignment — Add a retry link that clears the failed query.

## Full-stack development · 16-route-handlers — REST APIs

Explain GET and distinguish POST from PUT. Export verbs in route.ts. Request carries headers and JSON while NextRequest adds cookies and nextUrl. Return Response.json or NextResponse with 201 for creation and 400 for invalid data. See Postman guide.

Assignment — Document invalid and valid PATCH requests.

## Full-stack development · 17-server-actions — Forms and Server Actions

Explain FormData and distinguish use server from useActionState. Controlled fields mirror state. React Hook Form registers inputs and Zod parses values. Treat each action as publicly callable and check authorization before mutations. Revalidate related paths after writes.

Assignment — Preserve submitted values after validation errors.

## Full-stack development · 18-mongodb — MongoDB and Mongoose

Explain document and distinguish collection from schema. SQL tables use rows and joins. MongoDB can embed or reference via ref and populate. Compile models once and reuse connection promises. Use Atlas or localhost as described in README.

Assignment — Add a unique compound index and test duplicates.

## Full-stack development · 19-crud — Student CRUD

Explain create and distinguish read from update. Filter by owner first then search, sort and paginate. Confirm deletion before sending the ID. Distinguish stale selections from successful writes.

Assignment — Keep the current filter when deleting the last row.

## Full-stack development · 20-authentication — Authentication

Explain bcrypt and distinguish session from HttpOnly. Auth.js offers provider adapters. Here credentials are compared on the server. Google client ID identifies an app and the secret stays server-side. Match callback URLs exactly. Invalidate sessions on logout.

Assignment — Test two browsers and revoke one session.

## Full-stack development · 21-authorization — Authorization

Explain 401 and distinguish 403 from RBAC. Check sessions again in actions and APIs. A hidden menu is cosmetic. Next 16 uses proxy.ts for early routing. Read roles from trusted storage to respect revocation.

Assignment — Compare API access before and after sign-in.

## Full-stack development · 22-email-otp — Email verification

Explain SMTP and distinguish OTP from expiry. Nodemailer delivers a template. Generate random values on the server and store only digests. Consume a reset token atomically and invalidate sessions. Return neutral messages to avoid account discovery.

Assignment — Try reusing a consumed reset code.

## Full-stack development · 23-file-upload — File uploads

Explain multipart and distinguish MIME from object URL. Inspect bytes and dimensions after enforcing size caps. XHR reports progress. Revoke old previews and authorize deletion. Keep Cloudinary signing keys on the server since serverless disks are temporary.

Assignment — Reject oversized images before preview.

## Advanced Next.js · 24-caching-revalidation — Caching and revalidation

Explain memoization and distinguish force-cache from no-store. HTTP Cache-Control governs browsers and shared caches. Router cache holds client segments while route cache stores rendered output. Specify fetch policy explicitly. With cacheComponents enabled use cache, cacheLife and cacheTag define scope, lifetime and labels. updateTag in actions expires immediately for read-your-writes.

Assignment — Measure stale and fresh reads after mutation.

## Advanced Next.js · 25-seo-metadata — SEO and metadata

Explain title and distinguish canonical from Open Graph. Static metadata suits fixed pages. Await slugs in generateMetadata per article. robots controls crawling without securing data. Use article landmarks, descriptive links and alt text.

Assignment — Add an article and verify its canonical URL.

## Advanced Next.js · 26-state-management — State management

Explain useState and distinguish Context from useReducer. Use URLs for shareable filters and keep database truth on the server. Create stores inside providers for request isolation. Restore local storage after hydration.

Assignment — Implement removal in both stores.

## Advanced Next.js · 27-performance-security-testing — Performance and testing

Explain LCP and distinguish CLS from INP. Profile with DevTools and Lighthouse. Split large client imports with dynamic, optimize images and fonts and move work to server components. memo skips stable props, useMemo caches computations and useCallback retains callbacks. Validate scalar filters, escape text, verify origins, limit requests and set headers. Test pure logic with Vitest, DOM with RTL and async routes with Playwright.

Assignment — Write an end-to-end check for an async route.

## Real-world projects · 28-mini-projects — Mini projects

Explain todo and distinguish note from expense. Choose the smallest persistence scope that survives your test. Try a reload, an invalid input and a keyboard-only flow. Compare local tools to authenticated records.

Assignment — Extend notes with text search.

## Real-world projects · 29-capstone-project — Commerce capstone

Explain catalogue and distinguish wishlist from cart. Send identifiers and quantities. Resolve current prices on the server and store integer minor units. Protect administration and restrict order reads to owners. Checkout is simulated.

Assignment — Add order filtering by status.

## Real-world projects · 30-deployment — GitHub and deployment

Explain commit and distinguish branch from push. Resolve conflict markers and test before committing. Build with production variables. GitHub Pages cannot execute Node handlers, actions, authentication or ISR. See README for hosting and DNS checks.

Assignment — Write a release and rollback checklist.


## Practical assessment

### Day 1 · Greeting

Open src/app/course/01-introduction/examples/Example01.tsx alongside /. Try Ada. Expect Hello Ada!. Use a Server Component for static greetings. Move only the interactive field into the client bundle. A raw event handler in a server file fails compilation.

- Default a blank name to Guest
- Convert the greeting to uppercase

### Day 2 · Import alias

Open src/app/course/02-environment-setup/examples/Example02.tsx alongside /commands. Try src/components/Navbar. Expect @/components/Navbar. The alias comes from tsconfig paths. A leading slash instead addresses the public web root and will bypass alias resolution.

- Reverse an alias back to src
- Strip a trailing TSX extension

### Day 3 · Union guard

Open src/app/course/03-typescript/examples/Example04.tsx alongside /course/03-typescript. Try open. Expect A typed student field with a nickname fallback. A cast does not validate a response. Guard values before calling typed code. Optional properties still need a fallback.

- Allow pending as a third status
- Narrow a numeric string to an integer or return Invalid

### Day 4 · Route mapping

Open src/app/(website)/about/page.tsx alongside /about. Try app/(site)/about/page.tsx. Expect /about. A folder alone is not a public page. Keep a page and a route handler at separate paths so that each URL has one response owner.

- Detect a private folder
- Identify an HTTP handler by filename

### Day 5 · Shared segment

Open src/app/dashboard/template.tsx alongside /dashboard. Try dashboard/settings. Expect dashboard. Type in both fields before using the Settings link. A full browser reload destroys both drafts, so use Link to observe persistence.

- Read the leaf segment
- Count nonempty route segments

### Day 6 · Query encoding

Open src/components/Navigate.tsx alongside /dashboard. Try field kit. Expect q=field+kit. Do not concatenate raw input into a query. Ampersands can become new parameters. Compare push and replace with the Back button.

- Generate a page parameter
- Read q from a query string with an empty fallback

### Day 7 · Product lookup

Open src/app/products/[id]/page.tsx alongside /products. Try 1. Expect Field kit. Use notFound for unknown products. Returning an empty object can produce a misleading successful response.

- Check whether a product identifier is a single digit from 1 to 3
- Encode a slug for a product URL

### Day 8 · Photo segments

Open src/app/gallery/@modal/(.)photo/[id]/page.tsx alongside /gallery. Try gallery/photo/2. Expect 2. Reloading the intercepted address renders the full page. Missing slot defaults can cause a 404 during direct navigation.

- Construct a photo URL from a single id
- Recognize a named slot

### Day 9 · Public product DTO

Open src/app/products/page.tsx alongside /products. Try Lens,private-cost. Expect Only the name appears. Explicitly select public fields before serialization. This client exercise uses synthetic data. Real secrets must never cross the boundary.

- Trim the public name
- Send only the number of rows

### Day 10 · Live filter

Open src/app/course/10-client-components/examples/Example01.tsx alongside /course/10-client-components. Try pe. Expect Pen, Pencil. The use client boundary allows events and useState. The updater receives the latest count, so queued changes compose correctly. Reset replaces state directly. Reading localStorage during initial render can break hydration.

- Match only prefixes
- Show an empty-state message when nothing matches

### Day 11 · Revalidation interval

Open src/app/render/isr/page.tsx alongside /render. Try 60. Expect 60000 ms. Check timestamps using a production build. The first request after expiry can still return stale content while regeneration runs.

- Convert seconds to minutes
- Reject nonpositive intervals

### Day 12 · Responsive breakpoint

Open src/app/(website)/landing/page.tsx alongside /landing. Try 800. Expect Two columns. Rem-based media queries depend on browser defaults. Here 768 assumes 16px per rem. Avoid constructing partial utility names dynamically.

- Move the breakpoint to 1024
- Add a third column at 1280

### Day 13 · Aspect ratio

Open src/app/gallery/page.tsx alongside /gallery. Try 960. Expect 600 px. Width and height reserve the correct ratio. The sizes attribute tells the browser which width candidate is appropriate.

- Calculate height for 16 to 9
- Compute a double-density candidate width

### Day 14 · HTTP success

Open src/app/users/page.tsx alongside /users. Try 204. Expect Success. Fetch resolves for many HTTP errors. Inspect ok before parsing and avoid calling json on an empty 204 response.

- Detect a missing resource
- Detect a retryable server response

### Day 15 · Empty state

Open src/app/states/page.tsx alongside /states. Try Ada,Lin. Expect Ada · Lin. A rejected promise is a failure. An empty array is valid data. Keep failure recovery separate from the empty-state call to action.

- Ignore whitespace-only rows
- Show a loading label for pending

### Day 16 · HTTP verbs

Open src/services/students.ts alongside /projects/students. Try POST. Expect Create. A partial update should not overwrite omitted keys. Parse a narrow schema to prevent callers from setting owner fields.

- Map DELETE to removal
- Recognize partial and full updates

### Day 17 · Name validation

Open src/actions/account.ts alongside /register. Try Ada. Expect Accept. HTML required improves feedback but a direct request bypasses it. Parse every submitted field on the server before storing anything.

- Reject more than 60 characters
- Normalize repeated whitespace

### Day 18 · Document shape

Open src/models/Student.ts alongside /projects/students. Try Ada. Expect A document with name and grade. A valid identifier shape does not prove a document exists. The app uses a public UUID alongside MongoDB’s internal id.

- Build a product document with a price in cents
- Validate the hexadecimal shape of an ObjectId

### Day 19 · Pagination

Open src/app/projects/students/page.tsx alongside /projects/students. Try 2. Expect Kai, Ira. Changing filters can shorten the list. Clamp the page index and use a stable sort before slicing.

- Sort names before display
- Display only the first three names

### Day 20 · Password byte count

Open src/lib/auth.ts alongside /login. Try sample text. Expect 11 bytes. Use synthetic text only. Character count and UTF-8 byte count differ. Cookies hold an opaque token and the database holds its digest.

- Flag a sample over the bcrypt byte limit
- Check minimum sample length

### Day 21 · Access decision

Open src/app/api/admin/route.ts alongside /admin. Try user. Expect 403. This input demonstrates branching only. Obtain real identity from current on the server. Trusting a client role would allow privilege escalation.

- Show a sign-in prompt for missing identity
- Allow only the exact admin role

### Day 22 · Expiry check

Open src/actions/account.ts alongside /verify-email. Try 601. Expect Expired. The server compares a digest and expiry and consumes the matching record in one conditional update. Checking only the code shape proves nothing.

- Show remaining seconds without negative values
- Check the eight-digit OTP shape

### Day 23 · File budget

Open src/app/api/photo/route.ts alongside /upload. Try 524288. Expect Within limit. A filename or MIME label is a hint. Limit incoming bytes and decoded pixel count before creating a clean image.

- Compute KiB from bytes
- Accept only PNG and JPEG MIME labels

### Day 24 · Cache age

Open src/app/cache/page.tsx alongside /cache. Try 75. Expect Stale. A stale entry can still be served during background regeneration. Never share a cached personalized result across users.

- Compute remaining lifetime
- Build an item-specific cache tag

### Day 25 · Canonical path

Open src/app/projects/blog/[slug]/page.tsx alongside /projects/blog. Try First Post. Expect /projects/blog/first-post. Canonical URLs should identify the article without temporary tracking parameters. Escape less-than signs in JSON-LD before embedding.

- Append a brand to a title
- Build an absolute URL on a fixed origin

### Day 26 · Cart reducer

Open src/store/basket.ts alongside /cart. Try add,add,remove. Expect 1. Creating a module-level mutable store risks leaking state between requests. Each provider owns its store instance.

- Count add events only
- List unique item ids

### Day 27 · Performance budget

Open src/components/Quiz.tsx alongside /resources. Try 2800. Expect Investigate. Profile real user interactions and lab tests separately. One Lighthouse run cannot establish field performance.

- Convert milliseconds to seconds
- Check a local 150 KB bundle budget

### Day 28 · Expense total

Open src/components/Notebook.tsx alongside /projects. Try 12,5. Expect 17.00. Use integer cents in financial applications. Floating-point rounding makes decimal totals unsuitable for a payment ledger.

- Compute the highest expense
- Count positive expenses

### Day 29 · Cart subtotal

Open src/actions/shop.ts alongside /shop. Try 3. Expect 4500 cents. The client estimate is informational. At checkout use server-side prices. Persist the total so a later price change cannot rewrite past orders.

- Show a two-decimal dollar amount
- Accept only integer quantities from 1 to 100

### Day 30 · Release branch

Open src/app/robots.ts alongside /resources. Try main. Expect Production candidate. A branch label is only a convention. Inspect the target project, database and secrets before publishing a deployment.

- Recognize a feature branch
- Normalize a branch label for a preview

## Project review

Demonstrate tasks, notes, a blog article, city weather, expenses, device-local links, the roster, photo gallery, account lifecycle and contact form. For Field Supply present a search, category filter, cart and checkout. Show the saved order, try /admin with a normal account, then present the administrator workflow. Explain which values the server recalculates.
