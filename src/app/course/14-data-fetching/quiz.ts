const quiz = [
  {
    question: "Which concept pauses an async function?",
    options: [
      "Axios",
      "await",
      "Promise.all",
      "AbortController",
      "response.ok",
    ],
    answer: "pauses an async function",
    term: "await",
  },
  {
    question: "Which concept joins concurrent tasks?",
    options: [
      "AbortController",
      "response.ok",
      "Axios",
      "await",
      "Promise.all",
    ],
    answer: "joins concurrent tasks",
    term: "Promise.all",
  },
  {
    question: "Which concept cancels supported requests?",
    options: [
      "await",
      "Promise.all",
      "AbortController",
      "response.ok",
      "Axios",
    ],
    answer: "cancels supported requests",
    term: "AbortController",
  },
  {
    question: "Which concept indicates HTTP success?",
    options: [
      "response.ok",
      "Axios",
      "await",
      "Promise.all",
      "AbortController",
    ],
    answer: "indicates HTTP success",
    term: "response.ok",
  },
  {
    question: "Which concept rejects unsuccessful statuses by default?",
    options: [
      "Promise.all",
      "AbortController",
      "response.ok",
      "Axios",
      "await",
    ],
    answer: "rejects unsuccessful statuses by default",
    term: "Axios",
  },
];

export default quiz;
