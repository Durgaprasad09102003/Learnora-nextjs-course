# Implementation
- [x] Scaffold, dependencies and configuration
- [x] Navigation, 30 lesson routes, exercises and quiz content
- [x] Classroom services and authentication
- [x] Mini project routes and capstone demo
- [x] Guides and command reference
- [x] Local verification — npm run lint, npm run typecheck, npm run test (3 passed), npm run build (79 static pages), npm run test:e2e (7 passed in Chromium)
- [ ] External service checks


## Scope and remaining work

The browser suite checks the 30 lesson responses, counter and progress, student REST lifecycle and roster UI, contact, verification, reset token reuse, checkout, role checks, admin product creation/deletion, mobile homepage width and gallery routing. It does not exercise every preview, responsive breakpoint or deployment platform.

- [ ] Verify Atlas, SMTP, Google and Cloudinary with test credentials.
- [ ] Test deployment and shared infrastructure for production use. The local file store and process-local limits are single-process teaching tools.
- [ ] Expand the brief line annotations and conceptual demos into full instructor walkthroughs. Some examples link out to their live route. The query and branch labs illustrate decisions locally.
- [ ] Separate product media from profile media, persist wishlist/cart across visits, and add server-side pagination for large collections.
- [ ] Short URLs currently resolve only in the browser that created them. No external shortener service is used.
