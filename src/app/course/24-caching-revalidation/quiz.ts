const quiz = [
  {
    question: "Which concept deduplicates matching reads in one render?",
    options: [
      "revalidateTag",
      "memoization",
      "force-cache",
      "no-store",
      "revalidatePath",
    ],
    answer: "deduplicates matching reads in one render",
    term: "memoization",
  },
  {
    question: "Which concept opts fetch into reuse?",
    options: [
      "no-store",
      "revalidatePath",
      "revalidateTag",
      "memoization",
      "force-cache",
    ],
    answer: "opts fetch into reuse",
    term: "force-cache",
  },
  {
    question: "Which concept requests fresh data?",
    options: [
      "memoization",
      "force-cache",
      "no-store",
      "revalidatePath",
      "revalidateTag",
    ],
    answer: "requests fresh data",
    term: "no-store",
  },
  {
    question: "Which concept invalidates a route?",
    options: [
      "revalidatePath",
      "revalidateTag",
      "memoization",
      "force-cache",
      "no-store",
    ],
    answer: "invalidates a route",
    term: "revalidatePath",
  },
  {
    question: "Which concept marks tagged data stale with a profile?",
    options: [
      "force-cache",
      "no-store",
      "revalidatePath",
      "revalidateTag",
      "memoization",
    ],
    answer: "marks tagged data stale with a profile",
    term: "revalidateTag",
  },
];

export default quiz;
