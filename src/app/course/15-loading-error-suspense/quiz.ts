const quiz = [
  {
    question: "Which concept shows fallback while a descendant suspends?",
    options: ["Suspense", "loading.tsx", "error.tsx", "reset", "notFound"],
    answer: "shows fallback while a descendant suspends",
    term: "Suspense",
  },
  {
    question: "Which concept wraps a route segment in pending UI?",
    options: ["reset", "notFound", "Suspense", "loading.tsx", "error.tsx"],
    answer: "wraps a route segment in pending UI",
    term: "loading.tsx",
  },
  {
    question: "Which concept catches nested rendering failures?",
    options: ["loading.tsx", "error.tsx", "reset", "notFound", "Suspense"],
    answer: "catches nested rendering failures",
    term: "error.tsx",
  },
  {
    question: "Which concept retries a failed boundary?",
    options: ["notFound", "Suspense", "loading.tsx", "error.tsx", "reset"],
    answer: "retries a failed boundary",
    term: "reset",
  },
  {
    question: "Which concept selects missing resource UI?",
    options: ["error.tsx", "reset", "notFound", "Suspense", "loading.tsx"],
    answer: "selects missing resource UI",
    term: "notFound",
  },
];

export default quiz;
