const quiz = [
  {
    question: "Which concept builds a view in the browser?",
    options: [
      "dynamic rendering",
      "static rendering",
      "ISR",
      "streaming",
      "CSR",
    ],
    answer: "builds a view in the browser",
    term: "CSR",
  },
  {
    question: "Which concept waits for a request?",
    options: [
      "streaming",
      "CSR",
      "dynamic rendering",
      "static rendering",
      "ISR",
    ],
    answer: "waits for a request",
    term: "dynamic rendering",
  },
  {
    question: "Which concept reuses precomputed output?",
    options: [
      "static rendering",
      "ISR",
      "streaming",
      "CSR",
      "dynamic rendering",
    ],
    answer: "reuses precomputed output",
    term: "static rendering",
  },
  {
    question: "Which concept regenerates stale static output?",
    options: [
      "CSR",
      "dynamic rendering",
      "static rendering",
      "ISR",
      "streaming",
    ],
    answer: "regenerates stale static output",
    term: "ISR",
  },
  {
    question: "Which concept sends ready sections first?",
    options: [
      "ISR",
      "streaming",
      "CSR",
      "dynamic rendering",
      "static rendering",
    ],
    answer: "sends ready sections first",
    term: "streaming",
  },
];

export default quiz;
