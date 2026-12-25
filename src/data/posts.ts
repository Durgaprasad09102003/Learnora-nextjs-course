export const base = process.env.APP_URL || "http://localhost:3000";
export const posts = [
  {
    slug: "first-page",
    title: "Your first route",
    text: "Create app/about/page.tsx and export a component. Visit /about and edit its heading. A folder becomes public when it contains a page or a route handler.",
  },
  {
    slug: "loading",
    title: "Designing for slow responses",
    text: "Keep navigation visible while the main panel loads. Place a Suspense boundary around the slow query and reserve enough space for its final result.",
  },
];
