# Teaching plan

## Day 1 · Introduction to Next.js

Explain React library and distinguish Next.js framework from SPA.

- 15 min · Review Basic HTML and JavaScript. Ask why React library matters.
- 30 min · Open src/app/course/01-introduction/Theory.md. A restaurant can print menus ahead or write specials on demand. Pages Router uses pages/index and page data functions. App Router uses app/page and Server Components. A frontend calls services while full-stack code can implement both sides. Server features add hosting constraints.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/01-introduction. Open src/app/course/01-introduction/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/. Expect the first example to render the following JSX — `<strong>Hello Next.js!</strong>`.
- 20 min · Default a blank name to Guest. Convert the greeting to uppercase. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse Next.js framework with SPA, show that the former adds routing, bundling and server execution while the latter changes views without replacing the whole document. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept prepares reusable HTML ahead of time. Check the quiz. Homework — Personalize the greeting and compare View Source with Elements.

## Day 2 · Environment setup

Explain Node.js and distinguish npm from npx.

- 15 min · Review Introduction to Next.js. Ask why Node.js matters.
- 30 min · Open src/app/course/02-environment-setup/Theory.md. A workshop keeps tools separate from blueprints. Install Node 22 LTS with npm and reopen the terminal. Check versions before scaffolding. Development recompiles edits while start serves the last production build. See README for the file tour.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/02-environment-setup. Open src/app/course/02-environment-setup/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/commands. Expect the first example to render the following JSX — `<code>{process.version}</code>`.
- 20 min · Reverse an alias back to src. Strip a trailing TSX extension. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse npm with npx, show that the former installs dependencies and runs scripts while the latter runs a package executable. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept holds machine-specific configuration. Check the quiz. Homework — Add a private configuration flag and display only its presence.

## Day 3 · TypeScript essentials

Explain interface and distinguish union from generic.

- 15 min · Review Environment setup. Ask why interface matters.
- 30 min · Open src/app/course/03-typescript/Theory.md. A shipping label describes what a box should contain. JavaScript runs after types are erased. TSX embeds markup in typed code. Parse API responses at runtime since static declarations cannot check incoming JSON.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/03-typescript. Open src/app/course/03-typescript/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/course/03-typescript. Expect the first example to render the following JSX — `<p>{(42 as number).toFixed(2)}</p>`.
- 20 min · Allow pending as a third status. Narrow a numeric string to an integer or return Invalid. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse union with generic, show that the former permits one of several types while the latter preserves type information across calls. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept can be absent and may read as undefined. Check the quiz. Homework — Model an optional student nickname and handle missing values.

## Day 4 · App Router

Explain page.tsx and distinguish layout.tsx from route.ts.

- 15 min · Review TypeScript essentials. Ask why page.tsx matters.
- 30 min · Open src/app/course/04-app-router/Theory.md. A directory maps room numbers to doors. Nested folders add path segments. loading shows pending UI, error catches child failures, global-error replaces a failed root, not-found handles missing content, template remounts and default recovers unmatched slots.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/04-app-router. Open src/app/course/04-app-router/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/about. Expect the first example to render the following JSX — `<a href="/">Home</a>`.
- 20 min · Detect a private folder. Identify an HTTP handler by filename. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse layout.tsx with route.ts, show that the former wraps child routes while the latter handles HTTP methods. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept opts an underscore subtree out of routing. Check the quiz. Homework — Add a nested service page under the website group.

## Day 5 · Layouts and templates

Explain root layout and distinguish nested layout from children.

- 15 min · Review App Router. Ask why root layout matters.
- 30 min · Open src/app/course/05-layouts-templates/Theory.md. A picture frame stays while prints change. Place persistent controls in dashboard/layout and resettable controls in template. Separate root layouts in route groups require a full page load across roots.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/05-layouts-templates. Open src/app/course/05-layouts-templates/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/dashboard. Expect the first example to render the following JSX — `<header>Workspace</header>`.
- 20 min · Read the leaf segment. Count nonempty route segments. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse nested layout with children, show that the former wraps only a subtree while the latter receives nested content. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept keeps state across sibling navigation. Check the quiz. Homework — Move an input between layout and template and record its lifetime.

## Day 6 · Navigation

Explain Link and distinguish router.push from router.replace.

- 15 min · Review Layouts and templates. Ask why Link matters.
- 30 min · Open src/app/course/06-navigation/Theory.md. A bookmark records both chapter and filter. Use next/link for destinations and useRouter after events. On the server redirect ends rendering and permanentRedirect signals a lasting move. Wrap query readers in Suspense for static pages.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/06-navigation. Open src/app/course/06-navigation/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/dashboard. Expect the first example to render the following JSX — `<a href="?tab=one">Select one</a>`.
- 20 min · Generate a page parameter. Read q from a query string with an empty fallback. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse router.push with router.replace, show that the former adds browser history while the latter changes the current history entry. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept reads query values. Check the quiz. Homework — Build a sortable view with Back support.

## Day 7 · Dynamic routes

Explain [id] and distinguish [...slug] from [[...slug]].

- 15 min · Review Navigation. Ask why [id] matters.
- 30 min · Open src/app/course/07-dynamic-routes/Theory.md. A template prints one label per product. Await params in pages and generateMetadata. Validate identifiers before lookup. A catch-all provides an array while a single slug provides a string.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/07-dynamic-routes. Open src/app/course/07-dynamic-routes/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/products. Expect the first example to render the following JSX — `<a href="/products/1">Product one</a>`.
- 20 min · Check whether a product identifier is a single digit from 1 to 3. Encode a slug for a product URL. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse [...slug] with [[...slug]], show that the former requires one or more segments while the latter also accepts the base URL. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept stops rendering a missing resource. Check the quiz. Homework — Add a third product and handle an unknown slug.

## Day 8 · Advanced routing

Explain @modal and distinguish (.)photo from default.tsx.

- 15 min · Review Dynamic routes. Ask why @modal matters.
- 30 min · Open src/app/course/08-advanced-routing/Theory.md. A gallery overlays a magnifier on a wall. Soft navigation can keep the gallery mounted. Reload the nested photo URL for its standalone page. Count URL segments rather than slot folders for interception.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/08-advanced-routing. Open src/app/course/08-advanced-routing/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/gallery. Expect the first example to render the following JSX — `<a href="/gallery">Gallery</a>`.
- 20 min · Construct a photo URL from a single id. Recognize a named slot. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse (.)photo with default.tsx, show that the former intercepts a sibling segment while the latter provides a hard-load fallback. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept keeps organization out of the URL. Check the quiz. Homework — Add a fourth image and test direct and intercepted visits.

## Day 9 · Server Components

Explain Server Component and distinguish server-only from serialized props.

- 15 min · Review Advanced routing. Ask why Server Component matters.
- 30 min · Open src/app/course/09-server-components/Theory.md. A kitchen sends the dish without the equipment. App Router components default to server execution. Keep heavy libraries there to reduce browser downloads. Move handlers and browser APIs into small client leaves.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/09-server-components. Open src/app/course/09-server-components/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/products. Expect the first example to render the following JSX — `<p>Node {process.version}</p>`.
- 20 min · Trim the public name. Send only the number of rows. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse server-only with serialized props, show that the former blocks imports into client modules while the latter cross the server to client boundary. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept can await a database query on the server. Check the quiz. Homework — Render a price list without shipping the raw data module.

## Day 10 · Client Components

Explain use client and distinguish hydration from useState.

- 15 min · Review Server Components. Ask why use client matters.
- 30 min · Open src/app/course/10-client-components/Theory.md. A printed keypad gains wiring. Client Components can be prerendered on the server during initial load. Keep initial values deterministic and read window after mounting. Pass serializable data across boundaries.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/10-client-components. Open src/app/course/10-client-components/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/course/10-client-components. Expect the first example to render the following JSX — `<button onClick={()=>setCount(count+1)}>Count {count}</button>`.
- 20 min · Match only prefixes. Show an empty-state message when nothing matches. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse hydration with useState, show that the former attaches React behavior to initial HTML while the latter retains local values between renders. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept synchronizes with an external system after commit. Check the quiz. Homework — Combine a filter and a resettable quantity selector.

## Day 11 · Rendering strategies

Explain CSR and distinguish dynamic rendering from static rendering.

- 15 min · Review Client Components. Ask why CSR matters.
- 30 min · Open src/app/course/11-rendering-strategies/Theory.md. A newspaper has a printed edition and live ticker. Pages getStaticProps and getServerSideProps do not run in app. Compare the timestamps in production. Cache Components can combine a prerendered shell and suspended request content when enabled.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/11-rendering-strategies. Open src/app/course/11-rendering-strategies/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/render. Expect the first example to render the following JSX — `<a href="/render">Static</a>`.
- 20 min · Convert seconds to minutes. Reject nonpositive intervals. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse dynamic rendering with static rendering, show that the former waits for a request while the latter reuses precomputed output. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept sends ready sections first. Check the quiz. Homework — Record three timestamps across rebuilds and reloads.

## Day 12 · Styling with Tailwind

Explain global CSS and distinguish CSS Module from flex.

- 15 min · Review Rendering strategies. Ask why global CSS matters.
- 30 min · Open src/app/course/12-styling/Theory.md. Design tokens are shared paint swatches. Use variables for theme colors and select complete class strings conditionally so Tailwind can discover them. Resize the landing page and toggle dark mode.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/12-styling. Open src/app/course/12-styling/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/landing. Expect the first example to render the following JSX — `<p className="font-bold">Bold</p>`.
- 20 min · Move the breakpoint to 1024. Add a third column at 1280. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse CSS Module with flex, show that the former scopes class names to imports while the latter aligns a row or column. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept applies utilities at a minimum breakpoint. Check the quiz. Homework — Build a three-card grid that stacks on mobile.

## Day 13 · Images and fonts

Explain next/image and distinguish sizes from remotePatterns.

- 15 min · Review Styling with Tailwind. Ask why next/image matters.
- 30 min · Open src/app/course/13-images-fonts-assets/Theory.md. Reserve frames before hanging artwork. Specify dimensions to avoid layout shifts. Images lazy load by default. Use next/font/local for local files or next/font/google at build time. SVG icons scale cleanly and app/icon.svg supplies a favicon.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/13-images-fonts-assets. Open src/app/course/13-images-fonts-assets/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/gallery. Expect the first example to render the following JSX — `<a href="/images/1.png">Local asset</a>`.
- 20 min · Calculate height for 16 to 9. Compute a double-density candidate width. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse sizes with remotePatterns, show that the former describes rendered width while the latter limits allowed remote sources. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept serves files from the URL root. Check the quiz. Homework — Measure transferred bytes at two widths.

## Day 14 · Fetching data

Explain await and distinguish Promise.all from AbortController.

- 15 min · Review Images and fonts. Ask why await matters.
- 30 min · Open src/app/course/14-data-fetching/Theory.md. Send independent errands out together. Server fetch keeps credentials private. Client requests need loading and cleanup. REST resources use URLs and verbs. Sequence dependent requests only and validate fallback data.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/14-data-fetching. Open src/app/course/14-data-fetching/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/users. Expect the first example to render the following JSX — `<p>{await Promise.resolve("Ready")}</p>`.
- 20 min · Detect a missing resource. Detect a retryable server response. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse Promise.all with AbortController, show that the former joins concurrent tasks while the latter cancels supported requests. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept rejects unsuccessful statuses by default. Check the quiz. Homework — Disconnect the network and label fallback results.

## Day 15 · Suspense and recovery

Explain Suspense and distinguish loading.tsx from error.tsx.

- 15 min · Review Fetching data. Ask why Suspense matters.
- 30 min · Open src/app/course/15-loading-error-suspense/Theory.md. A departures board fills one flight at a time. Skeletons reserve space during streaming. Empty results are successful responses. Throw unexpected failures and offer recovery. global-error needs its own html and body.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/15-loading-error-suspense. Open src/app/course/15-loading-error-suspense/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/states. Expect the first example to render the following JSX — `<a href="/states">Load rows</a>`.
- 20 min · Ignore whitespace-only rows. Show a loading label for pending. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse loading.tsx with error.tsx, show that the former wraps a route segment in pending UI while the latter catches nested rendering failures. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept selects missing resource UI. Check the quiz. Homework — Add a retry link that clears the failed query.

## Day 16 · REST APIs

Explain GET and distinguish POST from PUT.

- 15 min · Review Suspense and recovery. Ask why GET matters.
- 30 min · Open src/app/course/16-route-handlers/Theory.md. A registrar accepts standardized forms. Export verbs in route.ts. Request carries headers and JSON while NextRequest adds cookies and nextUrl. Return Response.json or NextResponse with 201 for creation and 400 for invalid data. See Postman guide.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/16-route-handlers. Open src/app/course/16-route-handlers/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/projects/students. Expect the first example to render the following JSX — `<a href="/api/students">Read JSON</a>`.
- 20 min · Map DELETE to removal. Recognize partial and full updates. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse POST with PUT, show that the former creates a record while the latter replaces the editable representation. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept removes a resource. Check the quiz. Homework — Document invalid and valid PATCH requests.

## Day 17 · Forms and Server Actions

Explain FormData and distinguish use server from useActionState.

- 15 min · Review REST APIs. Ask why FormData matters.
- 30 min · Open src/app/course/17-server-actions/Theory.md. A receipt confirms a submitted form. Controlled fields mirror state. React Hook Form registers inputs and Zod parses values. Treat each action as publicly callable and check authorization before mutations. Revalidate related paths after writes.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/17-server-actions. Open src/app/course/17-server-actions/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/register. Expect the first example to render the following JSX — `<form><input name="q" aria-label="Search"/><button>Search</button></form>`.
- 20 min · Reject more than 60 characters. Normalize repeated whitespace. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse use server with useActionState, show that the former marks remote server functions while the latter retains the last action result. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept temporarily predicts a mutation result. Check the quiz. Homework — Preserve submitted values after validation errors.

## Day 18 · MongoDB and Mongoose

Explain document and distinguish collection from schema.

- 15 min · Review Forms and Server Actions. Ask why document matters.
- 30 min · Open src/app/course/18-mongodb/Theory.md. A document collection resembles folders of forms. SQL tables use rows and joins. MongoDB can embed or reference via ref and populate. Compile models once and reuse connection promises. Use Atlas or localhost as described in README.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/18-mongodb. Open src/app/course/18-mongodb/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/projects/students. Expect the first example to render the following JSX — `<p>{process.env.DEMO_MODE==="false"?"MongoDB":"Demo"}</p>`.
- 20 min · Build a product document with a price in cents. Validate the hexadecimal shape of an ObjectId. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse collection with schema, show that the former groups documents while the latter defines casting and validation. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept speeds selected reads at a write cost. Check the quiz. Homework — Add a unique compound index and test duplicates.

## Day 19 · Student CRUD

Explain create and distinguish read from update.

- 15 min · Review MongoDB and Mongoose. Ask why create matters.
- 30 min · Open src/app/course/19-crud/Theory.md. A class register changes one entry at a time. Filter by owner first then search, sort and paginate. Confirm deletion before sending the ID. Distinguish stale selections from successful writes.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/19-crud. Open src/app/course/19-crud/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/projects/students. Expect the first example to render the following JSX — `<a href="/projects/students">Open roster</a>`.
- 20 min · Sort names before display. Display only the first three names. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse read with update, show that the former queries matching records while the latter edits an existing record. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept bounds the visible result set. Check the quiz. Homework — Keep the current filter when deleting the last row.

## Day 20 · Authentication

Explain bcrypt and distinguish session from HttpOnly.

- 15 min · Review Student CRUD. Ask why bcrypt matters.
- 30 min · Open src/app/course/20-authentication/Theory.md. A desk issues temporary visitor passes. Auth.js offers provider adapters. Here credentials are compared on the server. Google client ID identifies an app and the secret stays server-side. Match callback URLs exactly. Invalidate sessions on logout.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/20-authentication. Open src/app/course/20-authentication/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/login. Expect the first example to render the following JSX — `<a href="/register">Create account</a>`.
- 20 min · Flag a sample over the bcrypt byte limit. Check minimum sample length. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse session with HttpOnly, show that the former associates requests with an identity while the latter blocks script reads of a cookie. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept delegates access to a provider. Check the quiz. Homework — Test two browsers and revoke one session.

## Day 21 · Authorization

Explain 401 and distinguish 403 from RBAC.

- 15 min · Review Authentication. Ask why 401 matters.
- 30 min · Open src/app/course/21-authorization/Theory.md. A staff pass opens only assigned doors. Check sessions again in actions and APIs. A hidden menu is cosmetic. Next 16 uses proxy.ts for early routing. Read roles from trusted storage to respect revocation.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/21-authorization. Open src/app/course/21-authorization/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/admin. Expect the first example to render the following JSX — `<a href="/profile">User</a>`.
- 20 min · Show a sign-in prompt for missing identity. Allow only the exact admin role. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse 403 with RBAC, show that the former denies an identified caller while the latter grants permissions by role. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept can redirect before rendering. Check the quiz. Homework — Compare API access before and after sign-in.

## Day 22 · Email verification

Explain SMTP and distinguish OTP from expiry.

- 15 min · Review Authorization. Ask why SMTP matters.
- 30 min · Open src/app/course/22-email-otp/Theory.md. A temporary claim ticket expires. Nodemailer delivers a template. Generate random values on the server and store only digests. Consume a reset token atomically and invalidate sessions. Return neutral messages to avoid account discovery.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/22-email-otp. Open src/app/course/22-email-otp/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/verify-email. Expect the first example to render the following JSX — `<a href="/verify-email">Verify</a>`.
- 20 min · Show remaining seconds without negative values. Check the eight-digit OTP shape. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse OTP with expiry, show that the former confirms mailbox access once while the latter limits the validity window. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept bounds attempts over time. Check the quiz. Homework — Try reusing a consumed reset code.

## Day 23 · File uploads

Explain multipart and distinguish MIME from object URL.

- 15 min · Review Email verification. Ask why multipart matters.
- 30 min · Open src/app/course/23-file-upload/Theory.md. A gallery checks each delivery before hanging it. Inspect bytes and dimensions after enforcing size caps. XHR reports progress. Revoke old previews and authorize deletion. Keep Cloudinary signing keys on the server since serverless disks are temporary.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/23-file-upload. Open src/app/course/23-file-upload/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/upload. Expect the first example to render the following JSX — `<input aria-label="Choose" type="file" accept="image/png"/>`.
- 20 min · Compute KiB from bytes. Accept only PNG and JPEG MIME labels. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse MIME with object URL, show that the former declares a media type while the latter previews a browser blob. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept persists files beyond server lifetimes. Check the quiz. Homework — Reject oversized images before preview.

## Day 24 · Caching and revalidation

Explain memoization and distinguish force-cache from no-store.

- 15 min · Review File uploads. Ask why memoization matters.
- 30 min · Open src/app/course/24-caching-revalidation/Theory.md. A price board needs updating after a sale. HTTP Cache-Control governs browsers and shared caches. Router cache holds client segments while route cache stores rendered output. Specify fetch policy explicitly. With cacheComponents enabled use cache, cacheLife and cacheTag define scope, lifetime and labels. updateTag in actions expires immediately for read-your-writes.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/24-caching-revalidation. Open src/app/course/24-caching-revalidation/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/cache. Expect the first example to render the following JSX — `<a href="/cache">Compare clocks</a>`.
- 20 min · Compute remaining lifetime. Build an item-specific cache tag. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse force-cache with no-store, show that the former opts fetch into reuse while the latter requests fresh data. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept marks tagged data stale with a profile. Check the quiz. Homework — Measure stale and fresh reads after mutation.

## Day 25 · SEO and metadata

Explain title and distinguish canonical from Open Graph.

- 15 min · Review Caching and revalidation. Ask why title matters.
- 30 min · Open src/app/course/25-seo-metadata/Theory.md. A catalogue card describes a book. Static metadata suits fixed pages. Await slugs in generateMetadata per article. robots controls crawling without securing data. Use article landmarks, descriptive links and alt text.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/25-seo-metadata. Open src/app/course/25-seo-metadata/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/projects/blog. Expect the first example to render the following JSX — `<article><h3>A story</h3></article>`.
- 20 min · Append a brand to a title. Build an absolute URL on a fixed origin. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse canonical with Open Graph, show that the former identifies a preferred URL while the latter describes social previews. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept provides machine-readable relationships. Check the quiz. Homework — Add an article and verify its canonical URL.

## Day 26 · State management

Explain useState and distinguish Context from useReducer.

- 15 min · Review SEO and metadata. Ask why useState matters.
- 30 min · Open src/app/course/26-state-management/Theory.md. Different notebooks serve different teams. Use URLs for shareable filters and keep database truth on the server. Create stores inside providers for request isolation. Restore local storage after hydration.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/26-state-management. Open src/app/course/26-state-management/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/cart. Expect the first example to render the following JSX — `<button onClick={()=>setCount(count+1)}>Basket {count}</button>`.
- 20 min · Count add events only. List unique item ids. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse Context with useReducer, show that the former passes values down a subtree while the latter computes state from actions. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept subscribes to lightweight stores. Check the quiz. Homework — Implement removal in both stores.

## Day 27 · Performance and testing

Explain LCP and distinguish CLS from INP.

- 15 min · Review State management. Ask why LCP matters.
- 30 min · Open src/app/course/27-performance-security-testing/Theory.md. An inspection checks both speed and locks. Profile with DevTools and Lighthouse. Split large client imports with dynamic, optimize images and fonts and move work to server components. memo skips stable props, useMemo caches computations and useCallback retains callbacks. Validate scalar filters, escape text, verify origins, limit requests and set headers. Test pure logic with Vitest, DOM with RTL and async routes with Playwright.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/27-performance-security-testing. Open src/app/course/27-performance-security-testing/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/resources. Expect the first example to render the following JSX — `<p>{"<b>Safe text</b>"}</p>`.
- 20 min · Convert milliseconds to seconds. Check a local 150 KB bundle budget. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse CLS with INP, show that the former measures visual instability while the latter measures interaction responsiveness. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept abuses ambient credentials. Check the quiz. Homework — Write an end-to-end check for an async route.

## Day 28 · Mini projects

Explain todo and distinguish note from expense.

- 15 min · Review Performance and testing. Ask why todo matters.
- 30 min · Open src/app/course/28-mini-projects/Theory.md. Small workshops isolate individual skills. Choose the smallest persistence scope that survives your test. Try a reload, an invalid input and a keyboard-only flow. Compare local tools to authenticated records.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/28-mini-projects. Open src/app/course/28-mini-projects/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/projects. Expect the first example to render the following JSX — `<a href="/projects/todo">Tasks</a>`.
- 20 min · Compute the highest expense. Count positive expenses. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse note with expense, show that the former retains free text while the latter records a cost. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept presents forecast data. Check the quiz. Homework — Extend notes with text search.

## Day 29 · Commerce capstone

Explain catalogue and distinguish wishlist from cart.

- 15 min · Review Mini projects. Ask why catalogue matters.
- 30 min · Open src/app/course/29-capstone-project/Theory.md. A cashier checks prices at the till. Send identifiers and quantities. Resolve current prices on the server and store integer minor units. Protect administration and restrict order reads to owners. Checkout is simulated.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/29-capstone-project. Open src/app/course/29-capstone-project/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/shop. Expect the first example to render the following JSX — `<a href="/shop">Browse</a>`.
- 20 min · Show a two-decimal dollar amount. Accept only integer quantities from 1 to 100. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse wishlist with cart, show that the former saves purchase intentions while the latter collects quantities. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept preserves historical pricing. Check the quiz. Homework — Add order filtering by status.

## Day 30 · GitHub and deployment

Explain commit and distinguish branch from push.

- 15 min · Review Commerce capstone. Ask why commit matters.
- 30 min · Open src/app/course/30-deployment/Theory.md. A release freezes a reviewed manuscript. Resolve conflict markers and test before committing. Build with production variables. GitHub Pages cannot execute Node handlers, actions, authentication or ISR. See README for hosting and DNS checks.
- 45 min · Run npm run dev. Visit http://localhost:3000/course/30-deployment. Open src/app/course/30-deployment/page.tsx then examples/Example01.tsx through Example04.tsx. Predict and edit the return expression. Compare http://localhost:3000/resources. Expect the first example to render the following JSX — `<code>git status</code>`.
- 20 min · Recognize a feature branch. Normalize a branch label for a preview. Compare solutions/Solution01.tsx and Solution02.tsx. If students confuse branch with push, show that the former points to a line of development while the latter publishes local commits. Run npm run typecheck to locate bad imports.
- 10 min · Ask which concept emits files for static hosts. Check the quiz. Homework — Write a release and rollback checklist.
