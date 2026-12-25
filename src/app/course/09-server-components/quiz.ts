const quiz = [
  {
    question: "Which concept runs outside the browser?",
    options: [
      "async component",
      "Server Component",
      "server-only",
      "serialized props",
      "composition",
    ],
    answer: "runs outside the browser",
    term: "Server Component",
  },
  {
    question: "Which concept blocks imports into client modules?",
    options: [
      "serialized props",
      "composition",
      "async component",
      "Server Component",
      "server-only",
    ],
    answer: "blocks imports into client modules",
    term: "server-only",
  },
  {
    question: "Which concept cross the server to client boundary?",
    options: [
      "Server Component",
      "server-only",
      "serialized props",
      "composition",
      "async component",
    ],
    answer: "cross the server to client boundary",
    term: "serialized props",
  },
  {
    question:
      "Which concept passes rendered children through a client wrapper?",
    options: [
      "composition",
      "async component",
      "Server Component",
      "server-only",
      "serialized props",
    ],
    answer: "passes rendered children through a client wrapper",
    term: "composition",
  },
  {
    question: "Which concept can await a database query on the server?",
    options: [
      "server-only",
      "serialized props",
      "composition",
      "async component",
      "Server Component",
    ],
    answer: "can await a database query on the server",
    term: "async component",
  },
];

export default quiz;
