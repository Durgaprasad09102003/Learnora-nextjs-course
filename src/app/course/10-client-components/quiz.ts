const quiz = [
  {
    question: "Which concept marks a browser entry boundary?",
    options: ["use client", "hydration", "useState", "event handler", "effect"],
    answer: "marks a browser entry boundary",
    term: "use client",
  },
  {
    question: "Which concept attaches React behavior to initial HTML?",
    options: ["event handler", "effect", "use client", "hydration", "useState"],
    answer: "attaches React behavior to initial HTML",
    term: "hydration",
  },
  {
    question: "Which concept retains local values between renders?",
    options: ["hydration", "useState", "event handler", "effect", "use client"],
    answer: "retains local values between renders",
    term: "useState",
  },
  {
    question: "Which concept responds to a user interaction?",
    options: ["effect", "use client", "hydration", "useState", "event handler"],
    answer: "responds to a user interaction",
    term: "event handler",
  },
  {
    question:
      "Which concept synchronizes with an external system after commit?",
    options: ["useState", "event handler", "effect", "use client", "hydration"],
    answer: "synchronizes with an external system after commit",
    term: "effect",
  },
];

export default quiz;
