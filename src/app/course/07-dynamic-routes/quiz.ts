const quiz = [
  {
    question: "Which concept matches a single segment?",
    options: [
      "[[...slug]]",
      "generateStaticParams",
      "notFound",
      "[id]",
      "[...slug]",
    ],
    answer: "matches a single segment",
    term: "[id]",
  },
  {
    question: "Which concept requires one or more segments?",
    options: [
      "[id]",
      "[...slug]",
      "[[...slug]]",
      "generateStaticParams",
      "notFound",
    ],
    answer: "requires one or more segments",
    term: "[...slug]",
  },
  {
    question: "Which concept also accepts the base URL?",
    options: [
      "generateStaticParams",
      "notFound",
      "[id]",
      "[...slug]",
      "[[...slug]]",
    ],
    answer: "also accepts the base URL",
    term: "[[...slug]]",
  },
  {
    question: "Which concept lists paths to build?",
    options: [
      "[...slug]",
      "[[...slug]]",
      "generateStaticParams",
      "notFound",
      "[id]",
    ],
    answer: "lists paths to build",
    term: "generateStaticParams",
  },
  {
    question: "Which concept stops rendering a missing resource?",
    options: [
      "notFound",
      "[id]",
      "[...slug]",
      "[[...slug]]",
      "generateStaticParams",
    ],
    answer: "stops rendering a missing resource",
    term: "notFound",
  },
];

export default quiz;
